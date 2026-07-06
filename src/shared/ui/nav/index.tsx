import { useState } from "react";

export default function Navbar({ isAuthenticated = false }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-4 items-center h-16">
          {/* Logo */}
          <div>
            <a
              href="/"
              className="text-2xl font-bold text-gray-900 dark:text-white"
            >
              Logo
            </a>
          </div>

          {/* Link 1 */}
          <div className="text-center">
            <a
              href="/repetition"
              className="text-gray-700 dark:text-gray-300 hover:text-blue-500 transition"
            >
              Repetition
            </a>
          </div>

          {/* Link 2 */}
          <div className="text-center">
            <a
              href="/create"
              className="text-gray-700 dark:text-gray-300 hover:text-blue-500 transition"
            >
              Create
            </a>
          </div>

          {/* User Menu */}
          <div className="flex justify-end relative">
            <button
              onClick={() => setOpen(!open)}
              className="w-10 h-10 rounded-full bg-blue-500 text-white font-semibold flex items-center justify-center hover:bg-blue-600 transition"
            >
              U
            </button>

            {open && (
              <div className="absolute right-0 top-12 w-48 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg overflow-hidden">
                {!isAuthenticated ? (
                  <a
                    href="/login"
                    className="block px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Login
                  </a>
                ) : (
                  <>
                    <a
                      href="/profile"
                      className="block px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      Profile
                    </a>

                    <a
                      href="/logout"
                      className="block px-4 py-2 text-red-500 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      Logout
                    </a>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
