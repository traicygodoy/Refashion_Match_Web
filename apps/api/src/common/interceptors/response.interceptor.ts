import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  data: T;
  meta?: PaginationMeta;
}

@Injectable()
export class ResponseInterceptor<T>
  implements NestInterceptor<T, ApiResponse<T> | null>
{
  intercept(
    _ctx: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<ApiResponse<T> | null> {
    return next.handle().pipe(
      map((value) => {
        if (value === null || value === undefined) return null;

        // Já está no formato envelope — passa direto
        if (
          typeof value === 'object' &&
          value !== null &&
          'data' in value &&
          'meta' in value
        ) {
          return value as unknown as ApiResponse<T>;
        }

        return { data: value };
      }),
    );
  }
}
