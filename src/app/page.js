
export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      <div className="bg-white/90 shadow-2xl rounded-2xl p-10 text-center w-[400px]">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          🎓 Welcome to <span className="text-indigo-600">School App</span>
        </h1>

        <div className="flex flex-col gap-4">
          <a
            href="/addSchool"
            className="bg-indigo-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-indigo-700 transition"
          >
            ➕ Add School
          </a>
          <a
            href="/showSchool"
            className="bg-pink-500 text-white py-2 px-4 rounded-lg font-medium hover:bg-pink-600 transition"
          >
            📋 Show Schools
          </a>
        </div>
      </div>
    </main>
  );
}

