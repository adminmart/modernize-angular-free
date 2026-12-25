import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import {MatIconModule} from '@angular/material/icon';
import {DatePipe} from '@angular/common';


export interface Section {
  name: string;
  updated: Date;
}

@Component({
  selector: 'app-lists',
  imports: [MatListModule, MatCardModule, DatePipe,MatIconModule],
  templateUrl: './lists.component.html',
})
export class AppListsComponent {
  typesOfShoes: string[] = ['Loafers', 'Sneakers'];

  folders: Section[] = [
    {
      name: 'Photos',
      updated: new Date('1/1/26'),
    },
    {
      name: 'Recipes',
      updated: new Date('1/17/26'),
    },
    {
      name: 'Work',
      updated: new Date('1/28/26'),
    },
  ];
  notes: Section[] = [
    {
      name: 'Vacation Itinerary',
      updated: new Date('2/20/26'),
    },
    {
      name: 'Kitchen Remodel',
      updated: new Date('1/18/26'),
    },
  ];
}
