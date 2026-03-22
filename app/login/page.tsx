"use client";

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow w-96">
        <h2 className="text-xl font-bold mb-6">Login</h2>

        <input
          className="w-full border p-2 mb-4 rounded"
          placeholder="Email"
        />

        <input
          type="password"
          className="w-full border p-2 mb-4 rounded"
          placeholder="Password"
        />

        <button className="w-full bg-blue-600 text-white p-2 rounded">
          Login
        </button>

        <p className="text-sm mt-4 text-center">
          Don't have account?{" "}
          <a href="/signup" className="text-blue-600">
            Sign up
          </a>
        </p>

        <p className="text-sm text-center mt-2">
          <a href="/forgot-password" className="text-red-500">
            Forgot Password?
          </a>
        </p>
      </div>
    </div>
  );
}