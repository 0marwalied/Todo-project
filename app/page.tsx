import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import { getTodos } from "@/actions/todos.actions";
import TodoList from "@/components/TodoList";
import AppLoader from "@/components/AppLoader";

// Reads request data (auth headers), so it must render inside <Suspense>.
async function Todos() {
  await auth.protect();
  const todos = await getTodos();
  return (
    <div className="flex flex-col gap-10 lg:w-5xl md:w-3xl w-full py-4">
      <TodoList todos={todos} />
    </div>
  );
}

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center space-y-2 p-2 w-full">
      <Suspense
        fallback={
          // flex-1 fills the space under the header, so the spinner sits mid-screen.
          <div role="status" className="flex flex-1 items-center justify-center">
            <AppLoader className="size-16" />
            <span className="sr-only">Loading…</span>
          </div>
        }
      >
        <Todos />
      </Suspense>
    </main>
  );
}
