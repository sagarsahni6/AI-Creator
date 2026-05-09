export default function Home() {
  return (
    <main className="flex min-h-screen bg-gray-50 text-gray-900">
      {/* Sidebar Placeholder */}
      <aside className="w-64 bg-white border-r border-gray-200 p-6 flex flex-col">
        <h1 className="text-2xl font-bold text-indigo-600 mb-8">AI Creator OS</h1>
        <nav className="flex-1 space-y-4">
          <a href="#" className="block px-4 py-2 bg-indigo-50 text-indigo-700 rounded-md font-medium">Dashboard</a>
          <a href="#" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md">Characters</a>
          <a href="#" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md">Generations</a>
          <a href="#" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md">Workflows</a>
          <a href="#" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md">Analytics</a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-10">
        <header className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-semibold">Creator Dashboard</h2>
          <div className="flex items-center space-x-4">
             <span className="text-sm font-medium text-gray-500">Credits: 1,500</span>
             <button className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 transition">Create Reel</button>
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
           <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm text-gray-500 font-medium mb-2">Total Views</h3>
              <p className="text-3xl font-bold">1.2M</p>
           </div>
           <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm text-gray-500 font-medium mb-2">Active Agents</h3>
              <p className="text-3xl font-bold">4</p>
           </div>
           <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm text-gray-500 font-medium mb-2">Pending Generations</h3>
              <p className="text-3xl font-bold">2</p>
           </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
           <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
           <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-50">
                 <div>
                    <p className="font-medium">Tech Trends 2024 Video</p>
                    <p className="text-sm text-gray-500">Character: CyberAlex</p>
                 </div>
                 <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">Completed</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-50">
                 <div>
                    <p className="font-medium">Viral Hook Generation</p>
                    <p className="text-sm text-gray-500">Agent: TrendAnalyzer</p>
                 </div>
                 <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">Processing 60%</span>
              </div>
           </div>
        </div>

      </div>
    </main>
  )
}
