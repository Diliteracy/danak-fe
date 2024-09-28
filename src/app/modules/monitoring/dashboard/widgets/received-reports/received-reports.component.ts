import {Component, Input, OnInit} from '@angular/core';
import {getCSSVariableValue} from "../../../../../_metronic/kt/_utils";

@Component({
  selector: 'app-received-reports',
  templateUrl: './received-reports.component.html',
})
export class ReceivedReportsComponent implements OnInit {
  @Input() response: any;
  @Input() chartColor: string = '';
  @Input() chartHeight: string;
  chartOptions: any = {};

  constructor() {
  }

  ngOnInit(): void {
    this.chartOptions = getChartOptions(this?.response?.reports, this.chartHeight, this.chartColor);
  }

  getTotalChildrenCount() {
    const reportsArray = Object.values(this?.response?.reports);
    const lastReport:any = reportsArray?.[reportsArray.length - 1];
    return lastReport?.count ?? 0;
  }
}

function getChartOptions(reports: any, chartHeight: string, chartColor: string) {
  const labelColor = getCSSVariableValue('--bs-gray-800');
  const strokeColor = getCSSVariableValue('--bs-gray-300');
  const baseColor = getCSSVariableValue('--bs-' + chartColor);
  const lightColor = getCSSVariableValue('--bs-' + chartColor + '-light');
  const dates = Object.keys(reports);
  const counts = dates.map(date => reports[date].count);
  return {
    series: [
      {
        name: 'گزارش دریافتی',
        data: counts,
      },
    ],
    chart: {
      fontFamily: 'inherit',
      type: 'area',
      height: chartHeight,
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
      sparkline: {
        enabled: true,
      },
    },
    plotOptions: {},
    legend: {
      show: false,
    },
    dataLabels: {
      enabled: false,
    },
    fill: {
      type: 'solid',
      opacity: 1,
    },
    stroke: {
      curve: 'smooth',
      show: true,
      width: 3,
      colors: [baseColor],
    },
    xaxis: {
      categories: dates,
    },
    yaxis: {
      min: 0,
      labels: {
        show: false,
        style: {
          colors: labelColor,
          fontSize: '12px',
        },
      },
    },
    states: {
      normal: {
        filter: {
          type: 'none',
          value: 0,
        },
      },
      hover: {
        filter: {
          type: 'none',
          value: 0,
        },
      },
      active: {
        allowMultipleDataPointsSelection: false,
        filter: {
          type: 'none',
          value: 0,
        },
      },
    },
    tooltip: {
      style: {
        fontSize: '12px',
      },
      y: {
        formatter: function (val: any) {
          return val + ' بار گزارش به سرور ارسال شده';
        },
      },
    },
    colors: [lightColor],
    markers: {
      colors: [lightColor],
      strokeColors: [baseColor],
      strokeWidth: 3,
    },
  };
}
