"use client";

import { useState } from "react";
import { TableCell, TableRow } from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ITodo } from "@/types";
import TodosTableActions from "./TodosTableActions";

const TodoRow = ({ todo }: { todo: ITodo }) => {
  const [open, setOpen] = useState(false);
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
      <TableRow
        tabIndex={0}
        className="cursor-pointer"
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          // Only the row itself: Enter inside a button or form must not open it.
          if (e.key === "Enter" && e.target === e.currentTarget) setOpen(true);
        }}
      >
        {/* max-w on a <td> is ignored, so truncate an inner block instead. */}
        <TableCell className="font-medium">
          <p className="max-w-60 truncate" title={todo.title}>
            {todo.title}
          </p>
        </TableCell>
        <TableCell>
          {body ? (
            <p className="max-w-sm truncate" title={body}>
              {body}
            </p>
          ) : (
            noDescription
          )}
        </TableCell>
        <TableCell>{status}</TableCell>
        {/* Clicks on edit/delete (and their portaled dialogs) bubble here
            through the React tree; stop them so they don't open the preview. */}
        <TableCell
          className="flex justify-end space-x-2"
          onClick={(e) => e.stopPropagation()}
        >
          <TodosTableActions todo={todo} />
        </TableCell>
      </TableRow>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="pr-6 leading-snug wrap-break-word">
              {todo.title}
            </DialogTitle>
            <DialogDescription>
              Created {todo.createdAt.toLocaleString()}
            </DialogDescription>
          </DialogHeader>
          <p className="whitespace-pre-wrap wrap-break-word">
            {body || noDescription}
          </p>
          {status}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default TodoRow;
