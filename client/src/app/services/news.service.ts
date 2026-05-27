import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TransferState, makeStateKey } from '@angular/platform-browser';
import { isPlatformServer } from '@angular/common';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { NewsApiResponse } from '../models/article.interface';

const STATE_KEY = makeStateKey<NewsApiResponse | null>('top-headlines');

@Injectable({ providedIn: 'root' })
export class NewsService {
  constructor(
    private http: HttpClient,
    private transferState: TransferState,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  getTopHeadlines(): Observable<NewsApiResponse> {
    const saved = this.transferState.get(STATE_KEY, null);
    if (saved) {
      this.transferState.remove(STATE_KEY); // clean up state from DOM after hydration
      return of(saved);
    }
    return this.http.get<NewsApiResponse>('/api/top-headlines').pipe(
      tap((data) => {
        if (isPlatformServer(this.platformId)) {
          this.transferState.set(STATE_KEY, data);
        }
      })
    );
  }
}
