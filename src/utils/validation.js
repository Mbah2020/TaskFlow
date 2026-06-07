const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin({ email, password }) {
  const errors = {};

  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }

  if (!password) {
    errors.password = "Password is required";
  }

  return errors;
}

export function validateRegister({ displayName, email, password, confirmPassword }) {
  const errors = validateLogin({ email, password });

  if (displayName.trim().length > 50) {
    errors.displayName = "Name must be 50 characters or less";
  }

  if (password && password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }

  if (!confirmPassword) {
    errors.confirmPassword = "Confirm your password";
  } else if (password !== confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }

  return errors;
}

export function validateTodo({ text }) {
  const errors = {};
  const trimmed = text.trim();

  if (!trimmed) {
    errors.text = "Task title is required";
  } else if (trimmed.length > 120) {
    errors.text = "Task title must be 120 characters or less";
  }

  return errors;
}
