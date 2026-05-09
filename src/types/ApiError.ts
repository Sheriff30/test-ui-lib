export type ApiErrorDetail = {
  code?: string;
  message: string;
  details?: string;
  data?: Record<string, unknown>;
  validationErrors?: Array<{
    members: string[];
    message: string;
  }>;
};

export type ApiError = {
  error: ApiErrorDetail;
};
