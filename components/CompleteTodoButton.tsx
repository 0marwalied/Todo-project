"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { updateTodo } from "@/actions/todos.actions";
import { ITodo } from "@/types";
import Spinner from "./Spinner";

const CompleteTodoButton = ({ todo }: { todo: ITodo }) => {
  const [isLoading, setIsLoading] = useState(false);

  async function handleComplete() {
    setIsLoading(true);
    try {
      // ponytail: resends title/body as shown on this page, so an edit made
      // in another tab is overwritten. Add a completed-only action if that bites.
      await updateTodo(todo.id, {
        title: todo.title,
        body: todo.body ?? undefined,
        completed: true,
      });
      toast.success("Todo completed.");
    } catch {
      toast.error("Couldn't complete the todo. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Button
      size="icon"
      variant="outline"
      aria-label="Mark as completed"
      title="Mark as completed"
      onClick={handleComplete}
      disabled={isLoading}
    >
      {isLoading ? <Spinner /> : <Check size={16} />}
    </Button>
  );
};

export default CompleteTodoButton;
