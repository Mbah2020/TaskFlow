export default function FirebaseSetupPage() {
  return (
    <div className="setup-page">
      <div className="setup-card">
        <h1>Firebase configuration required</h1>
        <p>
          Copy <code>.env.example</code> to <code>.env</code> and add your Firebase
          project credentials, then restart the dev server.
        </p>
        <ol>
          <li>Create a project at console.firebase.google.com</li>
          <li>Enable Email/Password authentication</li>
          <li>Create a Firestore database</li>
          <li>Add your web app and paste the config into <code>.env</code></li>
        </ol>
      </div>
    </div>
  );
}
