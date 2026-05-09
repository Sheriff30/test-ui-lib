export type ResultDto<T> = T;

export type PaginatedListDto<T> = {
  items: T[];
  totalCount: number;
};

export type PaginationParamsDto = {
  skipCount?: number;
  maxResultCount?: number;
  sorting?: string;
};

export * from './abp';
