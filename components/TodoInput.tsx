'use client';

import { useState } from 'react';

export default function TodoInput({ onAdd }: { onAdd: (text: string) => void }) {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (value.trim()) {
      onAdd(value);
      setValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        type="text"
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
        placeholder="Add a new task..."
        className="flex-1 px-5 py-3 rounded-2xl border-2 border-gray-200 focus:border-indigo-400 focus:outline-none text-gray-700 placeholder-gray-300 transition-colors text-base"
      />
      <button
        type="submit"
        disabled={!value.trim()}
        className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 disabled:bg-gray-200 disabled:cursor-not-allowed text-white font-semibold rounded-2xl transition-colors shadow-md hover:shadow-lg text-base"
      >
        Add
      </button>
    </form>
  );
}
