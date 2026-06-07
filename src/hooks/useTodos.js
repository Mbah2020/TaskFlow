import { useCallback, useEffect, useState } from "react";
import {
  addTodo,
  clearCompletedTodos,
  deleteTodo,
  subscribeTodos,
  toggleTodo,
  updateTodo,
} from "../services/todoService";

export function useTodos(userId) {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);

  useEffect(() => {
    if (!userId) {
      setTodos([]);
      setLoading(false);
      return undefined;
    }

    setLoading(true);
    setError(null);

    const unsubscribe = subscribeTodos(
      userId,
      (nextTodos) => {
        setTodos(nextTodos);
        setLoading(false);
        setError(null);
      },
      (message) => {
        setError(message);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [userId]);

  const runAction = useCallback(async (action) => {
    setActionError(null);
    try {
      await action();
    } catch (err) {
      setActionError(err.message || "Action failed");
    }
  }, []);

  const createTodo = useCallback(
    (todo) => runAction(() => addTodo(userId, todo)),
    [userId, runAction]
  );

  const editTodo = useCallback(
    (todoId, updates) => runAction(() => updateTodo(userId, todoId, updates)),
    [userId, runAction]
  );

  const removeTodo = useCallback(
    (todoId) => runAction(() => deleteTodo(userId, todoId)),
    [userId, runAction]
  );

  const toggleComplete = useCallback(
    (todo) => runAction(() => toggleTodo(userId, todo)),
    [userId, runAction]
  );

  const clearCompleted = useCallback(
    () => runAction(() => clearCompletedTodos(userId, todos)),
    [userId, todos, runAction]
  );

  return {
    todos,
    loading,
    error,
    actionError,
    createTodo,
    editTodo,
    removeTodo,
    toggleComplete,
    clearCompleted,
    dismissActionError: () => setActionError(null),
  };
}
