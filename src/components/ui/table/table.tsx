import * as React from "react"

import { cn } from "@utils"

function TableRoot({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b", className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",
        className
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-10 px-2 text-start align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pe-0",
        className
      )}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pe-0",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

type TableLoaderProps = {
  isLoading?: boolean
  colSpan: number
  rows?: number
}

function TableLoader({ isLoading, colSpan, rows = 10 }: TableLoaderProps) {
  if (!isLoading) return null
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <tr key={`loader-${i}`} data-slot="table-loader-row">
          <td colSpan={colSpan} className="p-2">
            <div className="h-8 w-full animate-pulse rounded bg-muted" />
          </td>
        </tr>
      ))}
    </>
  )
}

type TableEmptyProps = {
  colSpan: number
  when: boolean
  message?: React.ReactNode
}

function TableEmpty({ colSpan, when, message = "No results." }: TableEmptyProps) {
  if (!when) return null
  return (
    <tr data-slot="table-empty-row">
      <td
        colSpan={colSpan}
        className="text-muted-foreground h-24 text-center text-sm"
      >
        {message}
      </td>
    </tr>
  )
}

type TableCompound = typeof TableRoot & {
  Header: typeof TableHeader
  Body: typeof TableBody
  Footer: typeof TableFooter
  Row: typeof TableRow
  Head: typeof TableHead
  Cell: typeof TableCell
  Caption: typeof TableCaption
  Loader: typeof TableLoader
  Empty: typeof TableEmpty
}

const Table = TableRoot as TableCompound
Table.Header = TableHeader
Table.Body = TableBody
Table.Footer = TableFooter
Table.Row = TableRow
Table.Head = TableHead
Table.Cell = TableCell
Table.Caption = TableCaption
Table.Loader = TableLoader
Table.Empty = TableEmpty

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
  TableLoader,
  TableEmpty,
}
