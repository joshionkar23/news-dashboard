import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NewsCardComponent } from './news-card.component';
import { Article } from '../../models/article.interface';

const mockArticle: Article = {
  source: { id: null, name: 'Test News' },
  author: 'Test Author',
  title: 'Test Article Title',
  description: 'Test description for the article',
  url: 'https://example.com/article',
  urlToImage: 'https://via.placeholder.com/800x400.png',
  publishedAt: '2026-05-26T12:00:00Z',
  content: 'Full content here.',
};

describe('NewsCardComponent', () => {
  let component: NewsCardComponent;
  let fixture: ComponentFixture<NewsCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewsCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NewsCardComponent);
    component = fixture.componentInstance;
    component.article = mockArticle;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the article title', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.card-title')?.textContent?.trim()).toBe('Test Article Title');
  });

  it('should return a formatted date string', () => {
    expect(component.formattedDate).toContain('2026');
  });

  it('should link to the article URL', () => {
    const el = fixture.nativeElement as HTMLElement;
    const link = el.querySelector<HTMLAnchorElement>('a.card-link');
    expect(link?.href).toContain('example.com/article');
  });

  it('should display the image when urlToImage is set', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('img.card-image')).not.toBeNull();
  });

  it('should show placeholder when urlToImage is null', () => {
    component.article = { ...mockArticle, urlToImage: null };
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.card-image-placeholder')).not.toBeNull();
  });
});
