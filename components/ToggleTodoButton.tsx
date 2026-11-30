"use client";

import { useState } from "react";
import { Check, Undo2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { updateTodo } from "@/actions/todos.actions";
import { toDateInput } from "@/lib/utils";
import { ITodo } from "@/types";
import Spinner from "./Spinner";

const ToggleTodoButton = ({ todo }: { todo: ITodo }) => {
  const [isLoading, setIsLoading] = useState(false);
  const completed = !todo.completed;
  const label = completed ? "Mark as completed" : "Mark as uncompleted";

  async function handleToggle() {
    setIsLoading(true);
    try {
      // ponytail: resends title/body as shown on this page, so an edit made
      // in another tab is overwritten. Add a completed-only action if that bites.
      await updateTodo(todo.id, {
        title: todo.title,
        body: todo.body ?? undefined,
        dueDate: toDateInput(todo.dueDate),
        completed,
      });
      toast.success(
        completed ? "Todo completed." : "Todo moved back to uncompleted.",
      );
    } catch {
      toast.error("Couldn't update the todo. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Button
      size="icon"
      variant="outline"
      aria-label={label}
      title={label}
      onClick={handleToggle}
      disabled={isLoading}
    >
      {isLoading ? (
        <Spinner />
      ) : completed ? (
        <Check size={16} />
      ) : (
        <Undo2 size={16} />
      )}
    </Button>
  );
};

export default ToggleTodoButton;
