import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { TransferState } from '@angular/platform-browser';
import { NewsService } from './news.service';
import { NewsApiResponse } from '../models/article.interface';

const mockResponse: NewsApiResponse = {
  status: 'ok',
  totalResults: 1,
  articles: [
    {
      source: { id: null, name: 'Test Source' },
      author: null,
      title: 'Test Headline',
      description: 'A test description.',
      url: 'https://example.com/test',
      urlToImage: null,
      publishedAt: '2026-05-26T00:00:00Z',
      content: null,
    },
  ],
};

describe('NewsService', () => {
  let service: NewsService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TransferState],
    });
    service = TestBed.inject(NewsService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call GET /api/top-headlines', () => {
    service.getTopHeadlines().subscribe((res) => {
      expect(res.status).toBe('ok');
      expect(res.articles).toHaveLength(1);
      expect(res.articles[0].title).toBe('Test Headline');
    });

    const req = httpMock.expectOne('/api/top-headlines');
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should return cached TransferState value without making an HTTP request', () => {
      const transferState = TestBed.inject(TransferState);
      // import makeStateKey from the platform-browser package for proper typing
      const { makeStateKey } = require('@angular/platform-browser');
      // Use a non-generic call pattern to avoid ts-jest typing issues in this environment
      const key = (makeStateKey as any)('top-headlines');
    transferState.set(key, mockResponse);

    let result: NewsApiResponse | undefined;
    service.getTopHeadlines().subscribe((res) => (result = res));

    httpMock.expectNone('/api/top-headlines');
    expect(result?.articles[0].title).toBe('Test Headline');
  });
});
