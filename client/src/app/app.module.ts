import { NgModule, isDevMode } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ServiceWorkerModule } from '@angular/service-worker';

import { HeaderComponent } from './components/header/header.component';
import { NewsCardComponent } from './components/news-card/news-card.component';
import { NewsPageComponent } from './pages/news/news-page.component';
import { WorkerDemoComponent } from './pages/worker-demo/worker-demo.component';
import { MemoryDemoComponent } from './pages/memory-demo/memory-demo.component';
import { LeakyCounterComponent } from './pages/memory-demo/leaky-counter.component';
import { FixedCounterComponent } from './pages/memory-demo/fixed-counter.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    NewsCardComponent,
    NewsPageComponent,
    WorkerDemoComponent,
    MemoryDemoComponent,
    LeakyCounterComponent,
    FixedCounterComponent,
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    AppRoutingModule,
    ServiceWorkerModule.register('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000',
    }),
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule { }
