import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { NewsService } from '../../services/news.service';
import { Article } from '../../models/article.interface';

@Component({
  selector: 'app-news-page',
  templateUrl: './news-page.component.html',
  styleUrls: ['./news-page.component.scss'],
})
export class NewsPageComponent implements OnInit, OnDestroy {
  articles: Article[] = [];
  loading = true;
  error: string | null = null;

  private destroy$ = new Subject<void>();

  constructor(private news: NewsService) {}

  ngOnInit(): void {
    this.news
      .getTopHeadlines()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          this.articles = res?.articles ?? [];
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Failed to load articles. Is the proxy server running?';
          this.loading = false;
          console.error(err);
        },
      });
  }

  trackByIndex(index: number): number {
    return index;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
