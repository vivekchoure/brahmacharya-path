import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center 
                    bg-gradient-to-br from-cream via-white to-cream 
                    dark:from-gray-900 dark:via-gray-800 dark:to-black 
                    text-deepBrown dark:text-gray-100 p-6">

      <div className="p-10 rounded-2xl shadow-xl max-w-2xl w-full 
                      border border-gray-200 bg-white/80 dark:bg-gray-900/80 
                      backdrop-blur-md text-center transition-all duration-500">
        
        {/* Title */}
        <h1 className="text-4xl sm:text-5xl font-sanskrit text-saffron 
                       dark:text-yellow-400 mb-4 drop-shadow-md">
          🕉 Brahmacharya Path
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl font-body text-gray-700 dark:text-gray-300 
                      leading-relaxed mb-8">
          Begin your sacred journey of <span className="text-chakraBlue dark:text-blue-400 font-semibold">self-discipline</span> 
          and <span className="text-saffron dark:text-yellow-400 font-semibold">inner strength</span>.  
          Track your daily Brahmacharya practice and unlock milestones as you grow.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <Link
            to="/tracker"
            className="bg-chakraBlue dark:bg-blue-600 text-white px-8 py-3 rounded-full 
                       font-semibold shadow-md hover:shadow-lg 
                       hover:bg-deepBrown dark:hover:bg-gray-700 
                       transition-all duration-300"
          >
            📅 Start Tracking
          </Link>

          <Link
            to="/milestone"
            className="border-2 border-saffron dark:border-yellow-400 
                       text-saffron dark:text-yellow-400 px-8 py-3 rounded-full 
                       font-semibold hover:bg-saffron hover:text-white 
                       dark:hover:bg-yellow-400 dark:hover:text-black 
                       hover:shadow-md transition-all duration-300"
          >
            🌟 View Milestones
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
