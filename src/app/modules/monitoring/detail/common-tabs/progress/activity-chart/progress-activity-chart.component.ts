import {Component, Input, OnInit} from '@angular/core';
import {getCSSVariableValue} from "../../../../../../_metronic/kt/_utils";

@Component({
  selector: 'app-progress-activity-chart',
  templateUrl: './progress-activity-chart.component.html',
})
export class ProgressActivityChartComponent implements OnInit {
  @Input() activities: any [];
  groupedActivities: { [key: string]: number };

  chartOptions: any = {};

  constructor() {
  }

  ngOnInit(): void {
    this.groupedActivities = this.groupActivities(this.activities);
    this.chartOptions = getChartOptions(350, this.groupedActivities);
  }

  private groupActivities(activities: Activity[]): { [key: string]: number } {
    // Step 1: Group activities by date and uniqueName
    const groupedActivities = activities.reduce((acc: { [key: string]: { [key: string]: Activity } }, activity) => {
      // Extract the date part from createTimeStamp
      const date = new Date(activity.createTimeStamp).toISOString().split('T')[0];

      // Initialize the date group if it doesn't exist
      if (!acc[date]) {
        acc[date] = {};
      }

      // Get the uniqueName
      const uniqueName = activity.uniqueName;

      // Initialize the uniqueName group within the date if it doesn't exist
      if (!acc[date][uniqueName]) {
        acc[date][uniqueName] = activity;
      }

      return acc;
    }, {});

    // Step 2: Calculate the sum of 'completed' fields for each date
    const dateSums = Object.keys(groupedActivities).reduce((acc: { [key: string]: number }, date) => {
      // Calculate the sum of 'completed' fields for the current date
      // Assign the sum to the current date key
      acc[date] = Object.values(groupedActivities[date]).reduce((sum, activity: Activity) => {
        return sum + (activity.completed || 0);
      }, 0);

      return acc;
    }, {});

    // Step 3: Calculate the progress from the last item for each date
    const sortedDates = Object.keys(dateSums).sort();
    let previousSum = 0;
    return sortedDates.reduce((acc: { [key: string]: number }, date) => {
      const currentSum = dateSums[date];
      acc[date] = currentSum - previousSum;
      previousSum = currentSum;
      return acc;
    }, {});
  }


}

function getChartOptions(height: number, groupedActivities: any) {
  const labelColor = getCSSVariableValue('--bs-gray-500')
  const borderColor = getCSSVariableValue('--bs-gray-200')
  const baseColor = getCSSVariableValue('--bs-primary')
  const secondaryColor = getCSSVariableValue('--bs-gray-300')
  return {
    series: [
      {
        name: 'متوسط تعداد یکانه های انجام شده',
        data: Object.values(groupedActivities),
      },
    ],
    chart: {
      fontFamily: 'inherit',
      type: 'bar',
      height: height,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '30%',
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
      categories: Object.keys(groupedActivities),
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
      opacity: 1,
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
        formatter: function (val: number) {
          return val + ' یکانه';
        },
      },
    },
    colors: [baseColor, secondaryColor],
    grid: {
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

interface Activity {
  createTimeStamp: string;
  uniqueName: string;
  completed: number;
  total: number;
  activityId: number;
}
