import { BreakpointObserver } from '@angular/cdk/layout';
import { Component, DOCUMENT, ViewEncapsulation, inject, viewChild } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatSidenavContent, MatSidenavModule } from '@angular/material/sidenav';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { filter, map } from 'rxjs';

import { HeaderComponent } from './header/header.component';
import { BrandingComponent } from './sidebar/branding.component';
import { AppNavItemComponent } from './sidebar/nav-item/nav-item.component';
import { navItems } from './sidebar/sidebar-data';
import { AppTopstripComponent } from './top-strip/topstrip.component';

const BELOW_MONITOR = 'screen and (max-width: 1023px)';

@Component({
  selector: 'app-full',
  imports: [
    RouterOutlet,
    MatButtonModule,
    MatListModule,
    MatSidenavModule,
    NgScrollbarModule,
    AppNavItemComponent,
    AppTopstripComponent,
    BrandingComponent,
    HeaderComponent,
  ],
  templateUrl: './full.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class FullComponent {
  readonly navItems = navItems;

  private readonly content = viewChild<MatSidenavContent>('content');

  readonly isOver = toSignal(
    inject(BreakpointObserver)
      .observe(BELOW_MONITOR)
      .pipe(map((state) => state.matches)),
    { initialValue: false }
  );

  constructor() {
    // The theme styles are scoped to these classes on <html>
    inject(DOCUMENT).documentElement.classList.add('light-theme', 'blue_theme');

    // Scroll back to the top after each navigation
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(() => this.content()?.scrollTo({ top: 0 }));
  }
}
