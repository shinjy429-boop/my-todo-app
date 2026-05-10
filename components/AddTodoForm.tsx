"use client";

import { useRef } from "react";
import { addTodo } from "@/app/actions";

export default function AddTodoForm() {
  const ref = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    await addTodo(formData);
    ref.current?.reset();
  }

  return (
    <form ref={ref} action={handleSubmit} className="flex gap-2 mb-8">
      <input
        type="text"
        name="title"
        placeholder="새 할 일을 입력하세요..."
        required
        className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      <button
        type="submit"
        className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
      >
        추가
      </button>
    </form>
  );
}
