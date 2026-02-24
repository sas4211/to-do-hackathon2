"use client";

import { useState } from "react";
import { Todo } from "@/types/todo";

const PRIORITY_STYLES: Record<string, { badge: string; bar: string }> = {
  low:    { badge: "bg-gray-100 text-gray-500", bar: "bg-gray-300" },
  medium: { badge: "bg-orange-100 text-orange-700 border border-orange-200", bar: "bg-orange-400" },
  high:   { badge: "bg-orange-100 text-orange-700 border border-orange-200", bar: "bg-orange-500" },
  urgent: { badge: "bg-red-100 text-red-700 border border-red-200", bar: "bg-red-600" },
};

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onUpdate: (id: string, title: string, description: string | null) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onUpdate, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || "");

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(todo.id, editTitle.trim(), editDescription.trim() || null);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description || "");
    setIsEditing(false);
  };

  const formattedDate = new Date(todo.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const priority = todo.priority as string | undefined;
  const priorityStyle = priority ? PRIORITY_STYLES[priority] : null;

  if (isEditing) {
    return (
      <li className="bg-white border border-orange-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="h-0.5 bg-gradient-to-r from-red-600 to-orange-500" />
        <div className="p-4 space-y-3">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
            placeholder="Title"
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all resize-none"
            placeholder="Description (optional)"
            rows={2}
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="px-4 py-1.5 bg-gradient-to-r from-red-600 to-orange-500 text-white rounded-lg hover:from-red-700 hover:to-orange-600 text-sm font-semibold transition-all shadow-sm shadow-red-200"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-1.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 text-sm font-medium transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      </li>
    );
  }

  return (
    <li className={`bg-white border rounded-2xl overflow-hidden shadow-sm flex transition-all duration-200 hover:shadow-md ${
      todo.completed ? "border-gray-100 opacity-70" : "border-gray-100 hover:border-orange-200"
    }`}>
      {/* Colored left accent bar based on priority */}
      <div className={`w-1 flex-shrink-0 ${
        priorityStyle ? priorityStyle.bar : (todo.completed ? "bg-gray-200" : "bg-gradient-to-b from-red-500 to-orange-400")
      }`} />

      <div className="flex items-start gap-3 p-4 flex-1 min-w-0">
        {/* Custom checkbox */}
        <button
          onClick={() => onToggle(todo.id)}
          className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
            todo.completed
              ? "bg-orange-500 border-orange-500"
              : "border-gray-300 hover:border-red-400"
          }`}
          aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
        >
          {todo.completed && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          <h3 className={`text-sm font-semibold leading-snug ${
            todo.completed ? "line-through text-gray-400" : "text-gray-800"
          }`}>
            {todo.title}
          </h3>

          {priority && priorityStyle && (
            <span className={`inline-block mt-1.5 px-2 py-0.5 rounded-full text-xs font-semibold ${priorityStyle.badge}`}>
              {priority}
            </span>
          )}

          {todo.description && (
            <p className={`mt-1 text-xs leading-relaxed ${todo.completed ? "text-gray-400" : "text-gray-500"}`}>
              {todo.description}
            </p>
          )}

          {todo.tags && todo.tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {todo.tags.map((tag) => (
                <span key={tag} className="inline-block px-2 py-0.5 bg-red-50 text-red-600 text-xs rounded-full border border-red-100 font-medium">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {todo.due_date && (
            <p className={`mt-1.5 text-xs font-medium ${
              !todo.completed && new Date(todo.due_date) < new Date() ? "text-red-500" : "text-gray-400"
            }`}>
              Due {new Date(todo.due_date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
            </p>
          )}

          <p className="mt-1.5 text-xs text-gray-300">{formattedDate}</p>
        </div>

        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={() => setIsEditing(true)}
            className="text-xs text-gray-400 hover:text-orange-600 font-semibold transition-colors px-2 py-1 rounded-lg hover:bg-orange-50"
          >
            Edit
          </button>
          <button
            onClick={() => { if (confirm("Delete this task?")) onDelete(todo.id); }}
            className="text-xs text-gray-400 hover:text-red-600 font-semibold transition-colors px-2 py-1 rounded-lg hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      </div>
    </li>
  );
}
