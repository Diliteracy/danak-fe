import {Component, Input, input} from '@angular/core';

@Component({
  selector: 'app-progress-list-chart',
  templateUrl: './progress-list-chart.component.html',
})
export class ProgressListChartComponent {
  @Input() activities: any [];

  constructor() {
  }

  progressChart(activities: any[]) {
    let groupActivities = this.groupActivities(activities);
    return groupActivities.map(item => {
      return {
        percent: Math.round((item.completed / item.total) * 100),
        ...item
      }
    });
  }

  private groupActivities(activities: any[]) {
    if (!Array.isArray(activities) || activities.length === 0) {
      return []; // Return an empty array if the input is invalid
    }

    const groupedActivities = activities.reduce((groups, activity) => {
      const groupName = activity.uniqueName;
      groups[groupName] = (groups[groupName] || []).concat(activity);
      return groups;
    }, {});

    return Object.values(groupedActivities)
      .map((groupActivities: any) => groupActivities.reduce((max: any, activity: any) => (max.completed > activity.completed ? max : activity)))
      .filter((activity) => activity); // Remove potential null values;
  }
}
