import {Component, Input, OnInit} from '@angular/core';
import {getCSSVariableValue} from "../../../../../_metronic/kt/_utils";

@Component({
  selector: 'app-units-children-reports',
  templateUrl: './units-children-reports.component.html',
})
export class UnitsChildrenReportsComponent implements OnInit {
  @Input() response: any;
  @Input() chartColor: string = '';
  @Input() chartHeight: string;
  chartOptions: any = {};

  constructor() {
  }

  ngOnInit(): void {
    this.chartOptions = getChartOptions(this?.response?.reports, this.chartHeight, this.chartColor);
  }

  getLastChildren() {
    const reportsArray = Object.values(this?.response?.reports);
    const lastReport:any = reportsArray?.[reportsArray.length - 2];
    return lastReport?.children ?? 0;
  }

  getLastCompleted() {
    const reportsArray = Object.values(this?.response?.reports);
    const lastReport:any = reportsArray?.[reportsArray.length - 2];
    return lastReport?.completed ?? 0;
  }
}

function getChartOptions(reports: any, chartHeight: string, chartColor: string) {
  const labelColor = getCSSVariableValue('--bs-gray-500');
  const borderColor = getCSSVariableValue('--bs-gray-200');
  const secondaryColor = getCSSVariableValue('--bs-gray-300');
  const baseColor = getCSSVariableValue('--bs-' + chartColor);
  const dates = Object.keys(reports);
  const completed = dates.map(date => reports[date].completed);
  const children = dates.map(date => reports[date].children);

  const totalItems = dates.length;
  const maxItemsToShow = 5;
  const step = Math.ceil(totalItems / maxItemsToShow);

// Filtered arrays to include only every nth item
  const filteredDates = dates.filter((_, index) => index % step === 0);
  const filteredCompleted = completed.filter((_, index) => index % step === 0);
  const filteredChildren = children.filter((_, index) => index % step === 0);


  return {
    series: [
      {
        name: 'یونیت های تکمیل شده',
        data: filteredCompleted,
      },
      {
        name: 'تعداد کودکانی که در روز گزارش ارسال کردند',
        data: filteredChildren,
      },
    ],
    chart: {
      fontFamily: 'inherit',
      type: 'bar',
      height: chartHeight,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '50%',
        borderRadius: 5,
      },
    },
    legend: {
      show: false,
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ['transparent'],
    },
    xaxis: {
      categories: filteredDates,
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
        style: {
          colors: labelColor,
          fontSize: '12px',
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: labelColor,
          fontSize: '12px',
        },
      },
    },
    fill: {
      type: 'solid',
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
    },
    colors: [baseColor, secondaryColor],
    grid: {
      padding: {
        top: 10,
      },
      borderColor: borderColor,
      strokeDashArray: 4,
      yaxis: {
        lines: {
          show: true,
        },
      },
    },
  };
}
