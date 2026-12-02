"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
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
    {
      title: "Completed",
      todos: matches.filter((t) => t.completed),
      collapsible: true,
    },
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
        sections.map((section) => {
          // Completed only appears once at least one todo is completed.
          if (section.collapsible && !todos.some((t) => t.completed)) {
            return null;
          }
          const heading = (
            <h2 className="text-xl font-semibold">{section.title}</h2>
          );
          const content = section.todos.length ? (
            <TodosTable todos={section.todos} />
          ) : (
            <p className="text-center text-muted-foreground">
              {q
                ? `No ${section.title.toLowerCase()} todos match your search.`
                : `No ${section.title.toLowerCase()} todos.`}
            </p>
          );

          return section.collapsible ? (
            // Native <details>: collapsed by default, toggles without JS.
            // Forced open while searching so matches aren't hidden; React
            // only touches `open` when it changes, so manual toggles stick.
            <details
              key={section.title}
              open={q ? true : undefined}
              className="group"
            >
              <summary className="flex w-fit cursor-pointer list-none items-center gap-2 [&::-webkit-details-marker]:hidden">
                <ChevronRight className="size-5 transition-transform group-open:rotate-90" />
                {heading}
              </summary>
              <div className="mt-4">{content}</div>
            </details>
          ) : (
            <section key={section.title} className="flex flex-col gap-4">
              {heading}
              {content}
            </section>
          );
        })
      )}
    </>
  );
};

export default TodoList;
