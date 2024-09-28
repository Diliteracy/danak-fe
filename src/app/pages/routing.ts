import {Routes} from '@angular/router';
import {CenterComponent} from "../modules/monitoring/list/center/center.component";
import {FacilitatorComponent} from "../modules/monitoring/list/facilitator/facilitator.component";
import {ProgressComponent} from "../modules/monitoring/list/progress/progress.component";
import {CreateEditFacilitatorComponent} from "../modules/monitoring/create/facilitator/create-edit-facilitator.component";
import {CreateEditCenterComponent} from "../modules/monitoring/create/center/create-edit-center.component";
import {
  CenterFacilitatorRelationComponent
} from "../modules/monitoring/list/center-facilitator-relation/center-facilitator-relation.component";
import {
  CreateCenterFacilitatorRelationComponent
} from "../modules/monitoring/create/center-facilitator-relation/create-center-facilitator-relation.component";
import {TabletComponent} from "../modules/monitoring/list/tablet/tablet.component";
import {UserComponent} from "../modules/monitoring/list/user/user.component";


const Routing: Routes = [
  {
    path: 'dashboard',
    loadChildren: () => import('../modules/monitoring/dashboard/dashboard.module').then((m) => m.DashboardModule),
  },
  {
    path: 'builder',
    loadChildren: () => import('./builder/builder.module').then((m) => m.BuilderModule),
  },
  {
    path: 'crafted/pages/profile',
    loadChildren: () => import('../modules/profile/profile.module').then((m) => m.ProfileModule),
  },
  {
    path: 'crafted/account',
    loadChildren: () => import('../modules/account/account.module').then((m) => m.AccountModule),
  },
  {
    path: 'monitoring/center',
    component: CenterComponent
  },
  {
    path: 'monitoring/facilitator',
    component: FacilitatorComponent
  },
  {
    path: 'monitoring/progress',
    component: ProgressComponent
  },
  {
    path: 'monitoring/create-facilitator',
    component: CreateEditFacilitatorComponent
  },
  {
    path: 'monitoring/create-center',
    component: CreateEditCenterComponent
  },
  {
    path: 'monitoring/edit-center',
    component: CreateEditCenterComponent
  },
  {
    path: 'monitoring/edit-facilitator',
    component: CreateEditFacilitatorComponent
  },
  {
    path: 'monitoring/center-facilitator-relation',
    component: CenterFacilitatorRelationComponent
  },
  {
    path: 'monitoring/create-center-facilitator-relation',
    component: CreateCenterFacilitatorRelationComponent
  },
  {
    path: 'monitoring/tablet',
    component: TabletComponent
  },
  {
    path: 'monitoring/user',
    component: UserComponent
  },
  {
    path: 'crafted/pages/wizards',
    loadChildren: () => import('../modules/wizards/wizards.module').then((m) => m.WizardsModule),
  },
  {
    path: 'crafted/widgets',
    loadChildren: () => import('../modules/widgets-examples/widgets-examples.module').then((m) => m.WidgetsExamplesModule),
  },
  {
    path: 'apps/chat',
    loadChildren: () => import('../modules/apps/chat/chat.module').then((m) => m.ChatModule),
  },
  {
    path: 'monitoring/user/details',
    loadChildren: () => import('../modules/monitoring/detail/user/user-detail.module').then(m => m.UserDetailModule)
  },
  {
    path: 'monitoring/center/details',
    loadChildren: () => import('../modules/monitoring/detail/center/center-detail.module').then(m => m.CenterDetailModule)
  },
  {
    path: 'monitoring/facilitator/details',
    loadChildren: () => import('../modules/monitoring/detail/facilitator/facilitator-detail.module').then(m => m.FacilitatorDetailModule)
  },
  {
    path: 'monitoring/tablet/details',
    loadChildren: () => import('../modules/monitoring/detail/tablet/tablet-detail.module').then(m => m.TabletDetailModule)
  },
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'error/404',
  },
];

export {Routing};
