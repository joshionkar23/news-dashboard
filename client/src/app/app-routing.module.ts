import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NewsPageComponent } from './pages/news/news-page.component';
import { WorkerDemoComponent } from './pages/worker-demo/worker-demo.component';
import { MemoryDemoComponent } from './pages/memory-demo/memory-demo.component';

const routes: Routes = [
  { path: '', redirectTo: 'news', pathMatch: 'full' },
  { path: 'news', component: NewsPageComponent },
  { path: 'worker-demo', component: WorkerDemoComponent },
  { path: 'memory-demo', component: MemoryDemoComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    initialNavigation: 'enabledBlocking',
  })],
  exports: [RouterModule],
})
export class AppRoutingModule { }
