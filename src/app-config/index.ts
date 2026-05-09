export const AppConfig = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:44300/api',
  appName: import.meta.env.VITE_APP_NAME ?? 'React Starter App',
  defaultPageSize: 10,
  pageSizes: [10, 25, 50, 100],
} as const;

export const DataTableConfig = {
  defaultPageSize: AppConfig.defaultPageSize,
  pageSizes: AppConfig.pageSizes,
} as const;
