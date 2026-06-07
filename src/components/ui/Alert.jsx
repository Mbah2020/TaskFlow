function Alert({ variant = "error", message, onDismiss }) {
  if (!message) return null;

  return (
    <div className={`alert alert--${variant}`} role="alert">
      <span>{message}</span>
      {onDismiss && (
        <button
          type="button"
          className="alert__dismiss"
          onClick={onDismiss}
          aria-label="Dismiss"
        >
          &times;
        </button>
      )}
    </div>
  );
}

export default Alert;
