export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-600 mb-2">What I Reckon</h1>
        <p className="text-gray-600">The social network that keeps it civil.</p>
      </header>

      <main className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Share your thoughts:
        </label>
        <textarea 
          className="w-full border rounded-md p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
          rows={4}
          placeholder="I reckon..."
        />
        <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition">
          Post My Reckoning
        </button>
      </main>
    </div>
  );
}