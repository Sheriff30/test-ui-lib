import { forwardRef, type ComponentProps } from "react"
import { Loader2 } from "lucide-react"

import { cn } from "@utils"

import { Button } from "@components/ui/button"

type LoadingButtonProps = ComponentProps<typeof Button> & {
  loading?: boolean
  loadingText?: string
}

const LoadingButton = forwardRef<HTMLButtonElement, LoadingButtonProps>(
  (
    { loading = false, loadingText, disabled, children, className, ...props },
    ref,
  ) => {
    return (
      <Button
        ref={ref}
        disabled={disabled || loading}
        className={cn(className)}
        {...props}
      >
        {loading ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            {loadingText ?? children}
          </>
        ) : (
          children
        )}
      </Button>
    )
  },
)
LoadingButton.displayName = "LoadingButton"

export { LoadingButton }
