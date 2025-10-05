import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
      <div className="text-center bg-white p-10 rounded-2xl shadow-2xl">
        <h1 className="text-4xl font-bold text-gray-800 mb-3">Welcome Test Page 🎉</h1>
        <p className="text-gray-600 mb-5">This is a sample page built with Next.js and Tailwind CSS.</p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2 rounded-full transition">
          Get Started
        </button>
      </div>
    </div>
  );
}
