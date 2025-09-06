export function Header() {
  return (
    <header className="border-b border-gray-800 bg-black/50 backdrop-blur-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 py-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-2">TextBoard</h1>
          <p className="text-gray-400 text-sm">Pin the words you vibe with.</p>
          <div className="mt-4 flex justify-center gap-6 text-xs text-gray-500">
            <span>⌘K to add</span>
            <span>⌘S to search</span>
          </div>
        </div>
      </div>
    </header>
  )
}
