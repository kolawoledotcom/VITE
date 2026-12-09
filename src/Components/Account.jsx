function Account({ user }) {
    const displayName =
      user.user_metadata?.display_name ||
      user.email?.split("@")[0] ||
      "Listener";
  
    return (
      <div className="min-h-screen bg-neutral-950 text-white p-6 md:p-10">
  
        <div className="max-w-2xl mx-auto">
  
          <h1 className="text-3xl font-bold mb-2">
            My Account
          </h1>
  
          <p className="text-neutral-400 mb-8">
            Manage and view your account information.
          </p>
  
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
  
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 rounded-full bg-violet-600 flex items-center justify-center text-2xl font-bold">
                {displayName.charAt(0).toUpperCase()}
              </div>
  
              <div>
                <h2 className="text-xl font-semibold">
                  {displayName}
                </h2>
  
                <p className="text-sm text-neutral-400">
                  VITE Listener
                </p>
              </div>
            </div>
  
            <div className="space-y-5">
  
              <div>
                <p className="text-sm text-neutral-500 mb-1">
                  Full Name
                </p>
                <p className="font-medium">
                  {displayName}
                </p>
              </div>
  
              <div>
                <p className="text-sm text-neutral-500 mb-1">
                  Email Address
                </p>
                <p className="font-medium break-all">
                  {user.email}
                </p>
              </div>
  
              <div>
                <p className="text-sm text-neutral-500 mb-1">
                  Account Created
                </p>
                <p className="font-medium">
                  {new Date(user.created_at).toLocaleDateString()}
                </p>
              </div>
  
            </div>
  
          </div>
  
        </div>
      </div>
    );
  }
  
  export default Account;