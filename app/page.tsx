import { createClient } from "@/lib/supabase/server";
import AddTodoForm from "@/components/AddTodoForm";
import TodoList from "@/components/TodoList";
import type { Todo } from "@/types/todo";

export default async function Home() {
  const supabase = await createClient();
  const { data: todos } = await supabase
    .from("todos")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">My Todo App</h1>
          <p className="text-gray-500 text-sm">할 일을 관리하세요</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <AddTodoForm />
          <TodoList todos={(todos as Todo[]) ?? []} />
        </div>
      </div>
    </main>
  );
}
