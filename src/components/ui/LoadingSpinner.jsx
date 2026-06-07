function LoadingSpinner({ label = "Loading...", fullPage = false }) {
  return (
    <div className={`loading ${fullPage ? "loading--page" : ""}`} role="status">
      <div className="loading__spinner" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}

export default LoadingSpinner;
