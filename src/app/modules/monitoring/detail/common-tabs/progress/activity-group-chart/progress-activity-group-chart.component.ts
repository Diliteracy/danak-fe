import {Component, Input, OnInit} from '@angular/core';
import {getCSSVariableValue} from "../../../../../../_metronic/kt/_utils";

@Component({
  selector: 'app-progress-activity-group-chart',
  templateUrl: './progress-activity-group-chart.component.html',
})
export class ProgressActivityGroupChartComponent implements OnInit {
  @Input() activities: any [];
  groupedActivities: { [key: string]: ProgressData };

  chartOptions: any = {};

  constructor() {
  }

  ngOnInit(): void {
    this.groupedActivities = this.groupActivities(this.activities);
    this.chartOptions = getChartOptions(350, this.groupedActivities);
  }

  private groupActivities(activities: Activity[]): { [key: string]: ProgressData } {
    activities = activities.filter(it => it.createTimeStamp);
    // Step 1: Group activities by date and tabletId, keeping only the latest activity per list
    const latestActivitiesByDateAndTablet: { [key: string]: { [key: string]: Activity } } = {};

    activities.forEach(activity => {
      const date = new Date(activity.createTimeStamp).toISOString().split('T')[0];  // Extract date part
      const tabletId = activity.activityId;
      const uniqueName = activity.uniqueName;
      const key = `${date}|${tabletId}`;

      if (!latestActivitiesByDateAndTablet[key]) {
        latestActivitiesByDateAndTablet[key] = {};
      }

      // Check if we need to update the activity for this uniqueName
      if (
        !latestActivitiesByDateAndTablet[key][uniqueName] ||
        new Date(activity.createTimeStamp) > new Date(latestActivitiesByDateAndTablet[key][uniqueName].createTimeStamp)
      ) {
        latestActivitiesByDateAndTablet[key][uniqueName] = activity;
      }
    });
    // Step 2: Flatten the structure and calculate daily averages
    const activitiesByDate: { [key: string]: Activity[] } = {};

    Object.keys(latestActivitiesByDateAndTablet).forEach(key => {
      const [date, tabletId] = key.split('|');
      if (!activitiesByDate[date]) {
        activitiesByDate[date] = [];
      }
      activitiesByDate[date].push(...Object.values(latestActivitiesByDateAndTablet[key]));
    });

    // Step 3: Calculate average progress for each date
    const averageProgressByDate: { [key: string]: ProgressData } = {};

    Object.keys(activitiesByDate).forEach(date => {
      const activitiesOnDate = activitiesByDate[date];
      const totalProgress = activitiesOnDate.reduce((sum, activity) => {
        return sum + (activity.completed / activity.total) * 100;
      }, 0);
      averageProgressByDate[date] = {
        totalProgress: totalProgress,
        activitiesCount: activitiesOnDate.length,
        average: totalProgress / activitiesOnDate.length
      }
    });
    return averageProgressByDate;
  }


}

interface ProgressData {
  totalProgress: number;
  activitiesCount: number;
  average: number;
}

function getChartOptions(height: number, groupedActivities: { [key: string]: ProgressData }) {
  const labelColor = getCSSVariableValue('--bs-gray-500');
  const borderColor = getCSSVariableValue('--bs-gray-200');
  const baseColor = getCSSVariableValue('--bs-danger');
  const secondaryColor = getCSSVariableValue('--bs-gray-300');

  // Slice the groupedActivities to only include the first 20 items
  const categories = Object.keys(groupedActivities).slice(0, 10);
  const data = Object.values(groupedActivities).slice(0, 10);

  return {
    series: [
      {
        name: '',
        data: data.map(it => it.average),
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
      categories: categories,
      axisBorder: {
        show: true,
      },
      axisTicks: {
        show: true,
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
        formatter: function (value: number) {
          return `% ${parseFloat(value.toFixed(2))}`;
        },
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
        formatter: function (val: any, {dataPointIndex}: any) {
          const activity = data[dataPointIndex];
          return `میانگین درصد یکانه انجام شده: ${parseFloat(activity.average.toFixed(2))}%
          تعداد کودکانی که در این روز گزارش فرستادند: ${Math.round(activity.activitiesCount / 5)}`;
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
