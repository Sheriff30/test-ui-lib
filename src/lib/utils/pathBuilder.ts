type ParamValue = string | number | boolean;

export function pathBuilder(
  path: string,
  params: Record<string, ParamValue> = {},
): string {
  return Object.entries(params).reduce(
    (acc, [key, value]) => acc.replace(`:${key}`, encodeURIComponent(String(value))),
    path,
  );
}
