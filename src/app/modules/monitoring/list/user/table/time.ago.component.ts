import {Component, OnInit, Input} from '@angular/core';
import TimeAgo from 'javascript-time-ago';
import en from 'javascript-time-ago/locale/en';
import {round} from "javascript-time-ago/steps";
declare module 'javascript-time-ago/steps'

TimeAgo.addDefaultLocale(en);

// Add the locale to TimeAgo
TimeAgo.addLabels('en', 'custom',
  {
    day: {
      past: {
        one: "دیروز",
        other: "{0} روز گذشته"
      },
      future: {
        one: "",
        other: ""
      }
    }, hour: {
      past: {
        one: "ساعت گذشته",
        other: "{0} ساعت گذشته"
      },
      future: {
        one: "",
        other: ""
      }
    }, minute: {
      past: {
        one: "دقیقه پیش",
        other: "{0} دقیقه پیش"
      },
      future: {
        one: "",
        other: ""
      }
    }, month: {
      past: {
        one: "ماه گذشته",
        other: "{0} ماه گذشته"
      },
      future: {
        one: "",
        other: ""
      }
    }, week: {
      past: {
        one: "هفته گذشته",
        other: "{0} هفته گذشته"
      },
      future: {
        one: "",
        other: ""
      }
    }, year: {
      past: {
        one: "پارسال",
        other: "{0} سال پیش"
      },
      future: {
        one: "",
        other: ""
      }
    },
    second: {
      past: {
        one: "ثانیه اخیر",
        other: "{0} ثانیه پیش"
      },
      future: {
        one: "",
        other: ""
      }
    }
  }
);
@Component({
  selector: 'app-time-ago',
  template: '<span class="badge badge-light-info">{{ timeAgoString }}</span>',
})
export class TimeAgoComponent implements OnInit {
  @Input() createTimeStamp: string;
  @Input() connection: boolean=false;
  timeAgoString: string;

  private timeAgo: TimeAgo;

  constructor() {
    this.timeAgo = new TimeAgo('en-US');
  }

  ngOnInit(): void {
    this.updateTimeAgo();
  }

  private updateTimeAgo(): void {
    const date = new Date(this.createTimeStamp);
    const customStyle = {
      steps: round,
      labels: 'custom'
    };
    this.timeAgoString = this.timeAgo.format(date, customStyle);
    if (this.connection) this.timeAgoString = "آخرین ارتباط " + this.timeAgoString;
  }
}
