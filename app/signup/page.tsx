export default function SignupPage() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow w-96">
        <h2 className="text-xl font-bold mb-6">Create Committee</h2>

        <input className="w-full border p-2 mb-3 rounded" placeholder="Your Name" />
        <input className="w-full border p-2 mb-3 rounded" placeholder="Email" />
        <input className="w-full border p-2 mb-3 rounded" placeholder="Committee Name" />
        <input type="password" className="w-full border p-2 mb-3 rounded" placeholder="Password" />

        <button className="w-full bg-green-600 text-white p-2 rounded">
          Start 1 Year Plan
        </button>
      </div>
    </div>
  );
}