import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import { getTodos } from "@/actions/todos.actions";
import AddTodoForm from "@/components/AddTodoForm";
import TodosTabel from "@/components/TodosTabel";
import Spinner from "@/components/Spinner";

// Reads request data (auth headers), so it must render inside <Suspense>.
async function Todos() {
  await auth.protect();
  const todos = await getTodos();
  const sections = [
    { title: "Uncompleted", todos: todos.filter((t) => !t.completed) },
    { title: "Completed", todos: todos.filter((t) => t.completed) },
  ];
  return (
    <div className="flex flex-col gap-10 lg:w-5xl md:w-3xl w-full py-4">
      <div className="self-end">
        <AddTodoForm />
      </div>

      {!todos.length ? (
        <p className="text-center text-lg text-muted-foreground">
          No todos yet. Create one!
        </p>
      ) : (
        sections.map((section) => (
          <section key={section.title} className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold">
              {section.title} ({section.todos.length})
            </h2>
            {section.todos.length ? (
              <TodosTabel todos={section.todos} />
            ) : (
              <p className="text-center text-muted-foreground">
                No {section.title.toLowerCase()} todos.
              </p>
            )}
          </section>
        ))
      )}
    </div>
  );
}

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center space-y-2 p-2 w-full">
      <Suspense fallback={<Spinner />}>
        <Todos />
      </Suspense>
    </main>
  );
}
