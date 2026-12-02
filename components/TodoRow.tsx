"use client";

import { useState, useSyncExternalStore } from "react";
import { TableCell, TableRow } from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Circle, CircleCheck } from "lucide-react";
import { ITodo } from "@/types";
import TodosTableActions from "./TodosTableActions";

// false on the server and during hydration, true afterwards.
const noopSubscribe = () => () => {};
const useHydrated = () =>
  useSyncExternalStore(noopSubscribe, () => true, () => false);

const TodoRow = ({ todo }: { todo: ITodo }) => {
  const [open, setOpen] = useState(false);
  const hydrated = useHydrated();
  const body = todo.body?.trim();
  const noDescription = (
    <span className="text-muted-foreground italic">No description</span>
  );
  const status = (
    <Badge
      className="p-3 flex justify-center items-center"
      variant={todo.completed ? "default" : "secondary"}
    >
      {todo.completed ? "Completed" : "Uncompleted"}
    </Badge>
  );

  return (
    <>
      {/* Below `sm` each row becomes a card: cells stack inside a bordered box. */}
      <TableRow
        tabIndex={0}
        className="cursor-pointer max-sm:flex max-sm:flex-col max-sm:gap-2 max-sm:rounded-lg max-sm:border! max-sm:p-3"
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          // Only the row itself: Enter inside a button or form must not open it.
          if (e.key === "Enter" && e.target === e.currentTarget) setOpen(true);
        }}
      >
        {/* max-w on a <td> is ignored, so truncate an inner block instead. */}
        <TableCell className="font-medium max-sm:p-0">
          <p className="max-w-60 truncate max-sm:max-w-full" title={todo.title}>
            {todo.title}
          </p>
        </TableCell>
        <TableCell className="max-sm:p-0">
          {body ? (
            <p className="max-w-sm truncate max-sm:max-w-full" title={body}>
              {body}
            </p>
          ) : (
            noDescription
          )}
        </TableCell>
        <TableCell className="text-muted-foreground max-sm:p-0 max-sm:text-xs">
          <time dateTime={todo.createdAt.toISOString()}>
            <span className="sm:hidden">Created </span>
            {todo.createdAt.toLocaleDateString("en-US", {
              dateStyle: "medium",
              // The server only knows UTC; switch to the viewer's time zone
              // after hydration so both renders match first.
              timeZone: hydrated ? undefined : "UTC",
            })}
          </time>
        </TableCell>
        <TableCell className="max-sm:p-0">{status}</TableCell>
        {/* Clicks on edit/delete (and their portaled dialogs) bubble here
            through the React tree; stop them so they don't open the preview. */}
        <TableCell
          className="flex justify-end space-x-2 max-sm:p-0"
          onClick={(e) => e.stopPropagation()}
        >
          <TodosTableActions todo={todo} />
        </TableCell>
      </TableRow>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="gap-5 sm:max-w-lg">
          <DialogHeader className="gap-3 pr-8">
            <Badge variant={todo.completed ? "default" : "secondary"}>
              {todo.completed ? (
                <CircleCheck data-icon="inline-start" />
              ) : (
                <Circle data-icon="inline-start" />
              )}
              {todo.completed ? "Completed" : "Uncompleted"}
            </Badge>
            <DialogTitle className="text-xl font-semibold leading-snug wrap-break-word">
              {todo.title}
            </DialogTitle>
          </DialogHeader>

          <div className="flex flex-col gap-2">
            <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Description
            </h3>
            <DialogDescription
              render={<div />}
              className="max-h-64 overflow-y-auto rounded-lg bg-muted/50 p-3 leading-relaxed text-foreground whitespace-pre-wrap wrap-break-word"
            >
              {body || noDescription}
            </DialogDescription>
          </div>

          <DialogFooter>
            <span className="flex items-center gap-2 text-xs text-muted-foreground sm:mr-auto">
              <CalendarDays className="size-4" />
              Created{" "}
              {todo.createdAt.toLocaleString(undefined, {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </span>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default TodoRow;
