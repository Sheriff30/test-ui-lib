export type AbpPagedResultDto<T> = {
  items: T[] | null;
  totalCount: number;
};

export type AbpPagedRequestDto = {
  skipCount?: number;
  maxResultCount?: number;
  sorting?: string;
  filterText?: string;
};
