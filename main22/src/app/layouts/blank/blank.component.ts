import { Component } from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-blank',
  imports: [RouterOutlet, MatSidenavModule],
  templateUrl: './blank.component.html',
})
export class BlankComponent {}
