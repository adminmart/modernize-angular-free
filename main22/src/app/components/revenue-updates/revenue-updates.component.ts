import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { ApexOptions, ChartComponent } from 'ng-apexcharts';

interface Month {
  value: string;
  viewValue: string;
}

type RevenueUpdatesChart = Required<
  Pick<
    ApexOptions,
    | 'series'
    | 'chart'
    | 'dataLabels'
    | 'plotOptions'
    | 'yaxis'
    | 'xaxis'
    | 'tooltip'
    | 'stroke'
    | 'legend'
    | 'grid'
    | 'fill'
  >
>;

@Component({
  selector: 'app-revenue-updates',
  imports: [MatCardModule, MatFormFieldModule, MatSelectModule, ChartComponent],
  templateUrl: './revenue-updates.component.html',
})
export class AppRevenueUpdatesComponent {
  readonly months: Month[] = [
    { value: 'mar', viewValue: 'Year 2026' },
    { value: 'apr', viewValue: 'Year 2025' },
    { value: 'june', viewValue: 'Year 2024' },
  ];

  readonly revenueChart: RevenueUpdatesChart = {
  series: [
    {
      name: 'Eanings this month',
      data: [1500, 2700, 2200, 3000, 1500, 1000, 1400, 2400, 1900, 2300, 1400, 1100],
      color: 'var(--mat-sys-primary)',
    },
    {
      name: 'Expense this month',
      data: [-1800, -1100, -2500, -1500, -600, -1800, -1200, -2300, -1900, -2300, -1200, -2500],
      color: 'var(--mat-sys-secondary)',
    },
  ],

  chart: {
    type: 'bar',
    fontFamily: "inherit",
    foreColor: '#adb0bb',
    toolbar: {
      show: false,
    },
    height: 315,
    stacked: true,
  },

  fill: {
    opacity: 1,
  },

  plotOptions: {
    bar: {
      horizontal: false,
      barHeight: "60%",
      columnWidth: "20%",
      borderRadius: 6,
      borderRadiusApplication: 'end',
      borderRadiusWhenStacked: 'all',
    },
  },

  stroke: {
    show: false,
  },
  dataLabels: {
    enabled: false,
  },
  legend: {
    show: false,
  },
  grid: {
    borderColor: 'rgba(0,0,0,0.1)',
    strokeDashArray: 3,
    xaxis: {
      lines: {
        show: false,
      },
    },
  },
  yaxis: {
    min: -3000,
    max: 3000,
    tickAmount: 6,
    labels: {
      formatter: (val: number) => {
        return `${val / 1000}k`;
      }
    }
  },
  xaxis: {
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    axisBorder: {
      show: false,
    },
  },
  tooltip: {
    theme: "dark",
    y: {
      formatter: (val: number) => {
        return `${val}k`;
      }
    }
  },
  };
}
