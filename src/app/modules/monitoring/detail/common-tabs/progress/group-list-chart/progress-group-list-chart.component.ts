import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-progress-group-list-chart',
  templateUrl: './progress-group-list-chart.component.html',
})
export class ProgressGroupListChartComponent {
  @Input() activities: any [];
  @Input() children: any;

  constructor() {
  }

  progressChart(activities: any[]) {
    let groupActivities = this.groupBasedOnTabletUserId(activities);
    let namedActivities = this.nameActivities(groupActivities);
    return namedActivities;
  }

  private groupBasedOnUniqueName(activities: any[]) {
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

  private groupBasedOnTabletUserId(inputActivities: any[]) {
    if (!Array.isArray(inputActivities) || inputActivities.length === 0) {
      return []; // Return an empty array if the input is invalid
    }

    const groupedActivities = inputActivities.reduce((groups, activity: Activity) => {
      const groupName = activity.activityId;
      groups[groupName] = (groups[groupName] || []).concat(activity);
      return groups;
    }, {});
    Object.keys(groupedActivities).forEach((key: any) => {
      groupedActivities[key] = this.groupBasedOnUniqueName(groupedActivities[key]);
    });
    Object.keys(groupedActivities).forEach((key: any) => {
        let completedSum = groupedActivities[key]
          .reduce((acc: number, it: any) => acc + it.completed, 0);
        let totalSum = groupedActivities[key]
          .reduce((acc: number, it: any) => acc + it.total, 0);
        groupedActivities[key] = {
          id: key,
          percent: parseFloat(((completedSum / totalSum) * 100).toFixed(2)),
          totalSum: totalSum,
          completedSum: completedSum
        };
      }
    )
    return groupedActivities
  }


  private nameActivities(groupActivities: any) {
    const newGroupActivities: any = [];

    Object.keys(groupActivities).forEach((key: any) => {
      let child = this.findChildById(key)[0];
      const newKey = child.firstName + ' ' + child.lastName;
      newGroupActivities.push({
        id: groupActivities[key].id,
        name: newKey,
        percent: groupActivities[key].percent,
        total: groupActivities[key].totalSum,
        completed: groupActivities[key].completedSum,
      });
    });
    return newGroupActivities;
  }

  private findChildById(id: number) {
    return this.children.filter((child: any) => child.id == id);
  }
}

interface Activity {
  createTimeStamp: string;
  uniqueName: string;
  completed: number;
  total: number;
  activityId: number;
}
