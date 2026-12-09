function LandingPage({ onSignIn, onSignUp }) {
    return (
      <div className="min-h-screen bg-neutral-950 text-white flex flex-col">
        <header className="flex items-center justify-between px-6 md:px-12 py-6">
          <h1 className="text-3xl font-bold tracking-wider">
            VITE<span className="text-violet-500">.</span>
          </h1>
  
          <div className="flex items-center gap-3">
            <button
              onClick={onSignIn}
              className="px-4 py-2 text-sm hover:text-violet-400"
            >
              Sign In
            </button>
  
            <button
              onClick={onSignUp}
              className="bg-violet-600 hover:bg-violet-700 px-5 py-2.5 rounded-full text-sm font-semibold"
            >
              Create Account
            </button>
          </div>
        </header>
  
        <main className="flex-1 flex items-center justify-center px-6 py-16">
          <div className="max-w-3xl text-center">
            <p className="text-violet-400 uppercase tracking-[0.3em] text-sm mb-6">
              Your music. Your world.
            </p>
  
            <h2 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Discover music.
              <span className="text-violet-500"> Feel everything.</span>
            </h2>
  
            <p className="text-neutral-400 text-lg max-w-xl mx-auto mb-10">
              Discover new sounds, explore your favourite artists,
              and enjoy the music you love — all in one place.
            </p>
  
            <button
              onClick={onSignUp}
              className="bg-violet-600 hover:bg-violet-700 px-8 py-4 rounded-full font-semibold text-lg"
            >
              Get Started
            </button>
  
            <p className="text-neutral-500 text-sm mt-6">
              Already have an account?{" "}
              <button
                onClick={onSignIn}
                className="text-violet-400 hover:text-violet-300"
              >
                Sign in
              </button>
            </p>
          </div>
        </main>
  
        <footer className="text-center text-neutral-600 text-sm py-6">
          © 2026 VITE. All rights reserved.
        </footer>
      </div>
    );
  }
  
  export default LandingPage;