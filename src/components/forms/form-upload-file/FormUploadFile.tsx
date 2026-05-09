import { Upload, X } from 'lucide-react';
import { useId, useRef } from 'react';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';

import { Button } from '@components/ui';
import { cn } from '@utils';

import { FormControl } from '@components/forms/form-control';
import { FormLabel } from '@components/forms/form-label';
import { FormMessage } from '@components/forms/form-message';

type FormUploadFileProps<TFieldValues extends FieldValues = FieldValues> = {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  accept?: string;
  multiple?: boolean;
  maxSizeBytes?: number;
  containerClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
  className?: string;
};

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function FormUploadFile<TFieldValues extends FieldValues = FieldValues>({
  name,
  control,
  label,
  required,
  disabled,
  accept,
  multiple = false,
  maxSizeBytes,
  containerClassName,
  labelClassName,
  errorClassName,
  className,
}: FormUploadFileProps<TFieldValues>) {
  const id = `${name}-${useId()}`;
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <Controller<TFieldValues>
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const value = field.value as File | File[] | null | undefined;
        const files: File[] = Array.isArray(value) ? value : value ? [value] : [];

        const handleFiles = (fileList: FileList | null) => {
          if (!fileList) return;
          let next = Array.from(fileList);
          if (maxSizeBytes) next = next.filter((f) => f.size <= maxSizeBytes);
          if (!multiple) {
            field.onChange(next[0] ?? null);
          } else {
            field.onChange([...files, ...next]);
          }
        };

        const removeAt = (index: number) => {
          if (!multiple) {
            field.onChange(null);
          } else {
            const next = [...files];
            next.splice(index, 1);
            field.onChange(next);
          }
        };

        return (
          <FormControl className={containerClassName}>
            <FormLabel
              className={labelClassName}
              hidden={!label}
              error={error}
              htmlFor={id}
              required={required}
            >
              {label}
            </FormLabel>
            <div className="relative flex flex-col gap-2">
              <input
                id={id}
                ref={inputRef}
                type="file"
                accept={accept}
                multiple={multiple}
                disabled={disabled}
                className="sr-only"
                onChange={(event) => handleFiles(event.target.files)}
              />
              <Button
                type="button"
                variant="outline"
                disabled={disabled}
                onClick={() => inputRef.current?.click()}
                className={cn(
                  'w-full justify-start font-normal',
                  error && 'border-destructive',
                  className,
                )}
              >
                <Upload className="me-2 size-4" />
                {multiple ? 'Choose files' : 'Choose file'}
              </Button>
              {files.length > 0 && (
                <ul className="flex flex-col gap-1 text-sm">
                  {files.map((file, index) => (
                    <li
                      key={`${file.name}-${index}`}
                      className="border-border bg-muted/30 flex items-center justify-between gap-2 rounded-md border px-2 py-1"
                    >
                      <div className="flex min-w-0 flex-col">
                        <span className="truncate">{file.name}</span>
                        <span className="text-muted-foreground text-xs">
                          {formatSize(file.size)}
                        </span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => removeAt(index)}
                        aria-label={`Remove ${file.name}`}
                      >
                        <X className="size-4" />
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
              <FormMessage className={errorClassName} hidden={!error} error={error} />
            </div>
          </FormControl>
        );
      }}
    />
  );
}

export default FormUploadFile;
