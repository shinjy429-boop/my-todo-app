"use client";

import { toggleTodo, deleteTodo } from "@/app/actions";
import type { Todo } from "@/types/todo";

export default function TodoItem({ todo }: { todo: Todo }) {
  return (
    <li className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200 shadow-sm group hover:border-blue-200 transition-colors">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={(e) => toggleTodo(todo.id, e.target.checked)}
        className="w-5 h-5 rounded cursor-pointer accent-blue-500"
      />
      <span
        className={`flex-1 text-gray-800 ${
          todo.completed ? "line-through text-gray-400" : ""
        }`}
      >
        {todo.title}
      </span>
      <button
        onClick={() => deleteTodo(todo.id)}
        className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-all text-sm px-2"
        aria-label="삭제"
      >
        ✕
      </button>
    </li>
  );
}
