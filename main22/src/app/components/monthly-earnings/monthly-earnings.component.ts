import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { TablerIconComponent } from '@tabler/icons-angular';
import { ApexOptions, ChartComponent } from 'ng-apexcharts';

type MonthlyEarningsChart = Required<
  Pick<
    ApexOptions,
    | 'series'
    | 'chart'
    | 'stroke'
    | 'fill'
    | 'markers'
    | 'tooltip'
  >
>;

@Component({
  selector: 'app-monthly-earnings',
  imports: [MatCardModule, ChartComponent, TablerIconComponent],
  templateUrl: './monthly-earnings.component.html',
})
export class AppMonthlyEarningsComponent {
  readonly monthlyChart: MonthlyEarningsChart = {
  chart: {
    id: "sparkline3",
    type: "area",
    height: 60,
    sparkline: {
      enabled: true,
    },
    group: "sparklines",
    fontFamily: "inherit",
    foreColor: "#adb0bb",
  },
  series: [
    {
      name: "Earnings",
      color: "var(--mat-sys-secondary)",
      data: [25, 66, 20, 40, 12, 58, 20],
    },
  ],
  stroke: {
    curve: "smooth",
    width: 2,
  },
  fill: {
    type: "gradient",
    gradient: {
      shadeIntensity: 0,
      inverseColors: false,
      opacityFrom: 0.15,
      opacityTo: 0,
      stops: [20, 180],
    },
    opacity: 0.5,
  },
  markers: {
    size: 0,
  },
  tooltip: {
    theme: "dark",
    fixed: {
      enabled: true,
      position: "right",
    },
    x: {
      show: false,
    },
  },
  };
}
