import { Injectable, Inject, PLATFORM_ID, Optional } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { isPlatformServer } from '@angular/common';

@Injectable()
export class UniversalRelativeUrlInterceptor implements HttpInterceptor {
  private readonly baseUrl: string;

  constructor(
    @Inject(PLATFORM_ID) platformId: object,
    @Optional() @Inject('REQUEST') request: { protocol: string; get: (h: string) => string } | null,
  ) {
    if (isPlatformServer(platformId)) {
      const protocol = request?.protocol ?? 'http';
      const host = request?.get('host') ?? `localhost:${process.env['PORT'] ?? 4000}`;
      this.baseUrl = `${protocol}://${host}`;
    } else {
      this.baseUrl = '';
    }
  }

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    if (this.baseUrl && req.url.startsWith('/')) {
      return next.handle(req.clone({ url: `${this.baseUrl}${req.url}` }));
    }
    return next.handle(req);
  }
}
