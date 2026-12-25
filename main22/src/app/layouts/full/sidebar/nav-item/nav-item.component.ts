import { Component, computed, inject, input, linkedSignal, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { Router } from '@angular/router';

import { NavService } from 'src/app/services/nav.service';
import { NavItem } from './nav-item';

@Component({
  selector: 'app-nav-item',
  imports: [MatIconModule, MatListModule],
  templateUrl: './nav-item.component.html',
  host: { '[attr.aria-expanded]': 'expanded()' },
})
export class AppNavItemComponent {
  private readonly router = inject(Router);
  private readonly navService = inject(NavService);

  readonly item = input.required<NavItem>();
  readonly notify = output<void>();

  /** Opens by itself when the current URL is inside this item, and can be toggled by click. */
  readonly expanded = linkedSignal(() => {
    const route = this.item().route;
    return !!route && this.navService.currentUrl().startsWith(`/${route}`);
  });

  readonly active = computed(() => this.isCurrent(this.item()));
  readonly childActive = computed(() => this.hasCurrentChild(this.item()));

  onItemSelected() {
    const item = this.item();
    if (item.children?.length) {
      this.expanded.update((expanded) => !expanded);
    } else {
      this.router.navigate([item.route]);
    }
    window.scroll({ top: 0, left: 0, behavior: 'smooth' });
    if (!this.expanded() && window.innerWidth < 1024) {
      this.notify.emit();
    }
  }

  onSubItemSelected(item: NavItem) {
    if (!item.children?.length && this.expanded() && window.innerWidth < 1024) {
      this.notify.emit();
    }
  }

  openExternalLink(url: string | undefined) {
    if (url) {
      window.open(url, '_blank');
    }
  }

  private isCurrent(item: NavItem): boolean {
    return item.route === this.navService.currentUrl().split('#')[0];
  }

  private hasCurrentChild(item: NavItem): boolean {
    return !!item.children?.some((child) => this.isCurrent(child) || this.hasCurrentChild(child));
  }
}
