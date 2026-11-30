"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { ITodo } from "@/types";
import AddTodoForm from "./AddTodoForm";
import TodosTable from "./TodosTable";

// Search filters the already-loaded todos in the browser: no extra requests.
const TodoList = ({ todos }: { todos: ITodo[] }) => {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const matches = q
    ? todos.filter((t) =>
        `${t.title}\n${t.body ?? ""}`.toLowerCase().includes(q),
      )
    : todos;
  const sections = [
    { title: "Uncompleted", todos: matches.filter((t) => !t.completed) },
    { title: "Completed", todos: matches.filter((t) => t.completed) },
  ];

  return (
    <>
      <div className="flex items-center gap-2">
        {todos.length > 0 && (
          <Input
            type="search"
            placeholder="Search todos"
            aria-label="Search todos"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="sm:max-w-xs"
          />
        )}
        <div className="ml-auto shrink-0">
          <AddTodoForm />
        </div>
      </div>

      {!todos.length ? (
        <p className="text-center text-lg text-muted-foreground">
          No todos yet. Create one!
        </p>
      ) : (
        sections.map((section) => (
          <section key={section.title} className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold">{section.title}</h2>
            {section.todos.length ? (
              <TodosTable todos={section.todos} />
            ) : (
              <p className="text-center text-muted-foreground">
                {q
                  ? `No ${section.title.toLowerCase()} todos match your search.`
                  : `No ${section.title.toLowerCase()} todos.`}
              </p>
            )}
          </section>
        ))
      )}
    </>
  );
};

export default TodoList;
