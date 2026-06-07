import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  updateDoc,
  writeBatch,
} from "firebase/firestore";
import { db } from "./firebase";

function todosRef(userId) {
  if (!db) throw new Error("Firebase is not configured.");
  return collection(db, "users", userId, "todos");
}

function mapTodoDoc(snapshot) {
  const data = snapshot.data();

  return {
    id: snapshot.id,
    text: data.text,
    done: Boolean(data.done),
    category: data.category || "other",
    priority: data.priority || "medium",
    dueDate: data.dueDate || null,
    createdAt: data.createdAt?.toMillis?.() ?? Date.now(),
    updatedAt: data.updatedAt?.toMillis?.() ?? Date.now(),
  };
}

export function subscribeTodos(userId, onUpdate, onError) {
  return onSnapshot(
    todosRef(userId),
    (snapshot) => {
      const todos = snapshot.docs.map(mapTodoDoc);
      onUpdate(todos);
    },
    (error) => onError(error.message || "Failed to load tasks")
  );
}

export async function addTodo(userId, todo) {
  await addDoc(todosRef(userId), {
    text: todo.text.trim(),
    done: false,
    category: todo.category,
    priority: todo.priority,
    dueDate: todo.dueDate || null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateTodo(userId, todoId, updates) {
  const ref = doc(db, "users", userId, "todos", todoId);
  await updateDoc(ref, {
    ...updates,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteTodo(userId, todoId) {
  await deleteDoc(doc(db, "users", userId, "todos", todoId));
}

export async function toggleTodo(userId, todo) {
  await updateTodo(userId, todo.id, { done: !todo.done });
}

export async function clearCompletedTodos(userId, todos) {
  const completed = todos.filter((todo) => todo.done);
  if (completed.length === 0) return;

  const batch = writeBatch(db);
  completed.forEach((todo) => {
    batch.delete(doc(db, "users", userId, "todos", todo.id));
  });
  await batch.commit();
}
