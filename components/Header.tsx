import Navbar from "./Navbar";

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-500 rounded-lg"></div>
            <h1 className="text-2xl font-bold text-gray-900">AuthApp</h1>
          </div>
          <Navbar />
        </div>
      </div>
    </header>
  );
}