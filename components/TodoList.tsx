import type { Todo } from "@/types/todo";
import TodoItem from "./TodoItem";

export default function TodoList({ todos }: { todos: Todo[] }) {
  if (todos.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <p className="text-4xl mb-3">📝</p>
        <p>할 일이 없습니다. 위에서 추가해보세요!</p>
      </div>
    );
  }

  const remaining = todos.filter((t) => !t.completed).length;

  return (
    <div>
      <p className="text-sm text-gray-500 mb-4">
        총 {todos.length}개 중 {remaining}개 남음
      </p>
      <ul className="flex flex-col gap-2">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </div>
  );
}
