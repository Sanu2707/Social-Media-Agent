function AuthLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center">

      <div className="text-center">

        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>

        <p className="mt-4">
          Checking authentication...
        </p>

      </div>

    </div>
  );
}

export default AuthLoading;