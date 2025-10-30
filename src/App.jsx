import React, { useState } from 'react';
import { Film, Home, CreditCard, HelpCircle, Star, Clock, Calendar } from 'lucide-react';

const MovieWebsite = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedMovie, setSelectedMovie] = useState(null);

  const movies = [
    { id: 1, title: "The Quantum Paradox", genre: "Sci-Fi", year: 2024, rating: 8.5, duration: "148 min", description: "A brilliant physicist discovers a way to communicate across parallel universes, but each message creates unexpected consequences in both realities.", poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=300&h=450&fit=crop" },
    { id: 2, title: "Echoes of Tomorrow", genre: "Thriller", year: 2024, rating: 7.9, duration: "132 min", description: "When a detective starts receiving messages from his future self, he must prevent a series of crimes before they happen.", poster: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=300&h=450&fit=crop" },
    { id: 3, title: "Ocean's Heart", genre: "Adventure", year: 2023, rating: 8.2, duration: "125 min", description: "A marine biologist embarks on a dangerous journey to discover an ancient underwater civilization.", poster: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=300&h=450&fit=crop" },
    { id: 4, title: "The Last Symphony", genre: "Drama", year: 2024, rating: 9.1, duration: "156 min", description: "An aging composer writes his final masterpiece while confronting his troubled past and reconciling with his family.", poster: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=300&h=450&fit=crop" },
    { id: 5, title: "Neon Nights", genre: "Action", year: 2023, rating: 7.6, duration: "118 min", description: "In a cyberpunk metropolis, a rogue hacker teams up with a street fighter to take down a corrupt corporation.", poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=300&h=450&fit=crop" },
    { id: 6, title: "Whispers in the Wind", genre: "Romance", year: 2024, rating: 8.0, duration: "110 min", description: "Two strangers meet during a storm and discover they've been dreaming about each other for years.", poster: "https://images.unsplash.com/photo-1518929458119-e5bf444c30f4?w=300&h=450&fit=crop" },
    { id: 7, title: "Code Red", genre: "Action", year: 2023, rating: 7.4, duration: "135 min", description: "An elite military unit races against time to stop a terrorist plot threatening multiple cities.", poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=450&fit=crop" },
    { id: 8, title: "The Wanderer's Tale", genre: "Fantasy", year: 2024, rating: 8.8, duration: "162 min", description: "A young warrior embarks on an epic quest to find the legendary artifact that can save her kingdom.", poster: "https://images.unsplash.com/photo-1507499739999-097706ad8914?w=300&h=450&fit=crop" },
    { id: 9, title: "Midnight Confession", genre: "Mystery", year: 2023, rating: 7.8, duration: "122 min", description: "A priest hears a confession that leads him into a web of conspiracy and murder.", poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=300&h=450&fit=crop" },
    { id: 10, title: "Stellar Dawn", genre: "Sci-Fi", year: 2024, rating: 8.3, duration: "145 min", description: "Humanity's first colony ship encounters an alien signal that changes everything they thought they knew.", poster: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=300&h=450&fit=crop" },
    { id: 11, title: "The Painted Garden", genre: "Drama", year: 2023, rating: 7.7, duration: "108 min", description: "An artist returns to her hometown and reconnects with nature while healing from personal loss.", poster: "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?w=300&h=450&fit=crop" },
    { id: 12, title: "Thunder Strike", genre: "Action", year: 2024, rating: 7.2, duration: "128 min", description: "A former special forces operative must protect a witness who holds the key to exposing a global conspiracy.", poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=300&h=450&fit=crop" },
    { id: 13, title: "Autumn's Promise", genre: "Romance", year: 2023, rating: 8.1, duration: "115 min", description: "Two childhood friends reunite after twenty years and rediscover their connection.", poster: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=450&fit=crop" },
    { id: 14, title: "The Forgotten City", genre: "Mystery", year: 2024, rating: 8.4, duration: "140 min", description: "An archaeologist discovers an ancient city that reveals a shocking truth about human history.", poster: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=300&h=450&fit=crop" },
    { id: 15, title: "Phoenix Rising", genre: "Fantasy", year: 2023, rating: 7.9, duration: "138 min", description: "A young mage must master forbidden magic to save her world from an ancient evil.", poster: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=450&fit=crop" },
    { id: 16, title: "Silent Witness", genre: "Thriller", year: 2024, rating: 8.0, duration: "126 min", description: "A deaf photographer captures evidence of a crime and becomes the killer's next target.", poster: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=300&h=450&fit=crop" },
    { id: 17, title: "Cosmic Voyage", genre: "Sci-Fi", year: 2023, rating: 7.5, duration: "142 min", description: "A crew of astronauts discovers a wormhole that leads to a dimension beyond comprehension.", poster: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=300&h=450&fit=crop" },
    { id: 18, title: "The Chef's Legacy", genre: "Drama", year: 2024, rating: 8.6, duration: "120 min", description: "A struggling chef inherits his grandmother's restaurant and recipes, along with family secrets.", poster: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&h=450&fit=crop" },
    { id: 19, title: "Shadow Protocol", genre: "Action", year: 2023, rating: 7.3, duration: "133 min", description: "An intelligence agent goes rogue to expose corruption within her own agency.", poster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=300&h=450&fit=crop" },
    { id: 20, title: "Island of Dreams", genre: "Adventure", year: 2024, rating: 8.2, duration: "127 min", description: "A group of explorers searches for a mythical island said to grant wishes to those who find it.", poster: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=300&h=450&fit=crop" }
  ];

  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black text-white p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Film className="w-20 h-20 mx-auto mb-6 text-yellow-400" />
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-pink-500 bg-clip-text text-transparent">
            CineStream
          </h1>
          <p className="text-2xl text-gray-300">Your Ultimate Movie Destination</p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-8">
          <h2 className="text-3xl font-bold mb-4">Welcome to CineStream</h2>
          <p className="text-lg text-gray-300 mb-4">
            Discover an incredible collection of movies from every genre imaginable. Whether you're in the mood for heart-pounding action, mind-bending sci-fi, heartwarming romance, or gripping thrillers, we have something for everyone.
          </p>
          <p className="text-lg text-gray-300">
            Browse our extensive library, read detailed information about each film, and enjoy seamless streaming with our premium service. Your next favorite movie is just a click away!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-lg rounded-xl p-6 border border-white/10">
            <Film className="w-12 h-12 mb-4 text-blue-400" />
            <h3 className="text-xl font-bold mb-2">Vast Library</h3>
            <p className="text-gray-300">Access thousands of movies across all genres and decades</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-xl p-6 border border-white/10">
            <Star className="w-12 h-12 mb-4 text-yellow-400" />
            <h3 className="text-xl font-bold mb-2">HD Quality</h3>
            <p className="text-gray-300">Stream in stunning high definition with crystal clear audio</p>
          </div>
          <div className="bg-gradient-to-br from-pink-500/20 to-red-500/20 backdrop-blur-lg rounded-xl p-6 border border-white/10">
            <HelpCircle className="w-12 h-12 mb-4 text-pink-400" />
            <h3 className="text-xl font-bold mb-2">24/7 Support</h3>
            <p className="text-gray-300">Our team is always here to help you with any questions</p>
          </div>
        </div>
      </div>
    </div>
  );

  const MoviesPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Featured Movies</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {movies.map(movie => (
            <div 
              key={movie.id}
              onClick={() => {
                setSelectedMovie(movie);
                setCurrentPage('movie-detail');
              }}
              className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl overflow-hidden cursor-pointer transform transition hover:scale-105 hover:shadow-2xl border border-gray-700"
            >
              <img src={movie.poster} alt={movie.title} className="w-full h-72 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-bold mb-2 truncate">{movie.title}</h3>
                <div className="flex justify-between items-center text-sm text-gray-400">
                  <span>{movie.genre}</span>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 mr-1" />
                    <span>{movie.rating}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-400 mt-1">{movie.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const MovieDetailPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-8">
      <div className="max-w-5xl mx-auto">
        <button 
          onClick={() => setCurrentPage('movies')}
          className="mb-6 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition"
        >
          ← Back to Movies
        </button>
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden border border-gray-700">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            <div>
              <img src={selectedMovie.poster} alt={selectedMovie.title} className="w-full rounded-xl" />
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-4">{selectedMovie.title}</h1>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center bg-yellow-400/20 px-3 py-1 rounded-full">
                  <Star className="w-5 h-5 text-yellow-400 mr-2" />
                  <span className="text-lg font-bold">{selectedMovie.rating}</span>
                </div>
                <div className="flex items-center text-gray-400">
                  <Calendar className="w-5 h-5 mr-2" />
                  <span>{selectedMovie.year}</span>
                </div>
                <div className="flex items-center text-gray-400">
                  <Clock className="w-5 h-5 mr-2" />
                  <span>{selectedMovie.duration}</span>
                </div>
              </div>
              <div className="mb-6">
                <span className="inline-block bg-blue-600 px-4 py-1 rounded-full text-sm">
                  {selectedMovie.genre}
                </span>
              </div>
              <h2 className="text-2xl font-bold mb-3">Synopsis</h2>
              <p className="text-gray-300 leading-relaxed mb-6">{selectedMovie.description}</p>
              <button className="w-full bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-3 px-6 rounded-xl transition">
                Watch Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const PaymentPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-blue-900 to-black text-white p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Choose Your Plan</h1>
        <div className="grid gap-6">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border-2 border-gray-700 hover:border-blue-500 transition">
            <h2 className="text-2xl font-bold mb-2">Basic Plan</h2>
            <p className="text-4xl font-bold mb-4">$9.99<span className="text-lg text-gray-400">/month</span></p>
            <ul className="space-y-2 mb-6 text-gray-300">
              <li>✓ Watch on 1 device</li>
              <li>✓ HD Quality</li>
              <li>✓ Unlimited movies</li>
              <li>✓ Cancel anytime</li>
            </ul>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition">
              Select Basic
            </button>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 border-2 border-yellow-400 transform scale-105">
            <div className="bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full inline-block mb-2">
              MOST POPULAR
            </div>
            <h2 className="text-2xl font-bold mb-2">Premium Plan</h2>
            <p className="text-4xl font-bold mb-4">$14.99<span className="text-lg text-gray-200">/month</span></p>
            <ul className="space-y-2 mb-6">
              <li>✓ Watch on 4 devices</li>
              <li>✓ 4K Ultra HD Quality</li>
              <li>✓ Unlimited movies</li>
              <li>✓ Download offline</li>
              <li>✓ Cancel anytime</li>
            </ul>
            <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 rounded-xl transition">
              Select Premium
            </button>
          </div>

          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border-2 border-gray-700 hover:border-purple-500 transition">
            <h2 className="text-2xl font-bold mb-2">Family Plan</h2>
            <p className="text-4xl font-bold mb-4">$19.99<span className="text-lg text-gray-400">/month</span></p>
            <ul className="space-y-2 mb-6 text-gray-300">
              <li>✓ Watch on 6 devices</li>
              <li>✓ 4K Ultra HD Quality</li>
              <li>✓ Unlimited movies</li>
              <li>✓ Download offline</li>
              <li>✓ Parental controls</li>
              <li>✓ Cancel anytime</li>
            </ul>
            <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl transition">
              Select Family
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const SupportPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-white p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Support Center</h1>
        
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 mb-6 border border-gray-700">
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          
          <div className="space-y-4">
            <div className="bg-gray-800/50 p-4 rounded-xl">
              <h3 className="font-bold text-lg mb-2">How do I cancel my subscription?</h3>
              <p className="text-gray-300">You can cancel anytime from your account settings. Your access will continue until the end of your billing period.</p>
            </div>
            
            <div className="bg-gray-800/50 p-4 rounded-xl">
              <h3 className="font-bold text-lg mb-2">Can I download movies for offline viewing?</h3>
              <p className="text-gray-300">Yes! Premium and Family plan members can download unlimited movies to watch offline on mobile devices.</p>
            </div>
            
            <div className="bg-gray-800/50 p-4 rounded-xl">
              <h3 className="font-bold text-lg mb-2">What devices are supported?</h3>
              <p className="text-gray-300">CineStream works on smart TVs, computers, tablets, and smartphones. Stream anywhere, anytime!</p>
            </div>
            
            <div className="bg-gray-800/50 p-4 rounded-xl">
              <h3 className="font-bold text-lg mb-2">Is there a free trial?</h3>
              <p className="text-gray-300">Yes! New users get a 7-day free trial on any plan. Cancel before the trial ends and you won't be charged.</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 border border-blue-400">
          <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
          <p className="mb-6 text-gray-100">Can't find what you're looking for? Our support team is here to help!</p>
          
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="bg-white/20 p-3 rounded-full mr-4">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold">Email Support</p>
                <p className="text-gray-200">support@cinestream.com</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="bg-white/20 p-3 rounded-full mr-4">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold">Live Chat</p>
                <p className="text-gray-200">Available 24/7</p>
              </div>
            </div>
            
            <button className="w-full bg-white text-purple-600 hover:bg-gray-100 font-bold py-3 rounded-xl transition mt-4">
              Start Live Chat
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      <nav className="bg-black/90 backdrop-blur-lg border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Film className="w-8 h-8 text-red-500 mr-2" />
              <span className="text-white text-xl font-bold">CineStream</span>
            </div>
            <div className="flex space-x-1">
              <button
                onClick={() => setCurrentPage('home')}
                className={`flex items-center px-4 py-2 rounded-lg transition ${
                  currentPage === 'home' ? 'bg-red-600 text-white' : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <Home className="w-4 h-4 mr-2" />
                Home
              </button>
              <button
                onClick={() => setCurrentPage('movies')}
                className={`flex items-center px-4 py-2 rounded-lg transition ${
                  currentPage === 'movies' || currentPage === 'movie-detail' ? 'bg-red-600 text-white' : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <Film className="w-4 h-4 mr-2" />
                Movies
              </button>
              <button
                onClick={() => setCurrentPage('payment')}
                className={`flex items-center px-4 py-2 rounded-lg transition ${
                  currentPage === 'payment' ? 'bg-red-600 text-white' : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <CreditCard className="w-4 h-4 mr-2" />
                Payment
              </button>
              <button
                onClick={() => setCurrentPage('support')}
                className={`flex items-center px-4 py-2 rounded-lg transition ${
                  currentPage === 'support' ? 'bg-red-600 text-white' : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <HelpCircle className="w-4 h-4 mr-2" />
                Support
              </button>
            </div>
          </div>
        </div>
      </nav>

      {currentPage === 'home' && <HomePage />}
      {currentPage === 'movies' && <MoviesPage />}
      {currentPage === 'movie-detail' && <MovieDetailPage />}
      {currentPage === 'payment' && <PaymentPage />}
      {currentPage === 'support' && <SupportPage />}
    </div>
  );
};

export default MovieWebsite;
