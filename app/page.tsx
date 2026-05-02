import Link from 'next/link'
import { Dumbbell, Users, Clock, Trophy } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/50 backdrop-blur-md z-50 border-b border-gray-800">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Dumbbell className="w-8 h-8 text-red-500" />
              <span className="text-2xl font-bold">Fitness Forge</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="hover:text-red-500 transition">About</a>
              <a href="#classes" className="hover:text-red-500 transition">Classes</a>
              <a href="#pricing" className="hover:text-red-500 transition">Pricing</a>
              <a href="#contact" className="hover:text-red-500 transition">Contact</a>
            </div>
            <Link href="/login">
              <button className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg font-semibold transition">
                Member Login
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto text-center">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            FORGE YOUR FUTURE
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Transform your body, elevate your mind, and join a community dedicated to excellence.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-lg font-bold text-lg transition">
              Start Free Trial
            </button>
            <button className="border border-white hover:bg-white hover:text-black px-8 py-4 rounded-lg font-bold text-lg transition">
              View Classes
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-gray-900/50">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <Users className="w-12 h-12 mx-auto mb-4 text-red-500" />
              <h3 className="text-xl font-bold mb-2">Expert Trainers</h3>
              <p className="text-gray-400">Certified professionals to guide your journey</p>
            </div>
            <div className="text-center p-6">
              <Clock className="w-12 h-12 mx-auto mb-4 text-red-500" />
              <h3 className="text-xl font-bold mb-2">24/7 Access</h3>
              <p className="text-gray-400">Train on your schedule, any time</p>
            </div>
            <div className="text-center p-6">
              <Dumbbell className="w-12 h-12 mx-auto mb-4 text-red-500" />
              <h3 className="text-xl font-bold mb-2">Premium Equipment</h3>
              <p className="text-gray-400">State-of-the-art machines and free weights</p>
            </div>
            <div className="text-center p-6">
              <Trophy className="w-12 h-12 mx-auto mb-4 text-red-500" />
              <h3 className="text-xl font-bold mb-2">Results Driven</h3>
              <p className="text-gray-400">Proven programs that deliver results</p>
            </div>
          </div>
        </div>
      </section>

      {/* Classes */}
      <section id="classes" className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Our Classes</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'HIIT Training', desc: 'High-intensity interval training for maximum calorie burn', time: '45 min' },
              { name: 'Strength & Power', desc: 'Build muscle and increase strength with progressive overload', time: '60 min' },
              { name: 'Yoga & Mobility', desc: 'Improve flexibility, balance, and mental clarity', time: '50 min' },
              { name: 'Boxing Fitness', desc: 'Learn proper technique while getting an incredible workout', time: '55 min' },
              { name: 'Spin Class', desc: 'High-energy cycling with motivating music', time: '45 min' },
              { name: 'CrossFit', desc: 'Functional movements at high intensity', time: '60 min' }
            ].map((cls, i) => (
              <div key={i} className="bg-gray-800 rounded-xl p-6 hover:bg-gray-700 transition border border-gray-700">
                <h3 className="text-2xl font-bold mb-2 text-red-500">{cls.name}</h3>
                <p className="text-gray-300 mb-4">{cls.desc}</p>
                <p className="text-sm text-gray-400">Duration: {cls.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6 bg-gray-900/50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Membership Plans</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: 'Basic', price: '29', features: ['24/7 Gym Access', 'Locker Room', 'Free WiFi'] },
              { name: 'Pro', price: '59', features: ['All Basic Features', 'Unlimited Classes', 'Personal Training (2x/month)', '+ Guest Pass'], highlight: true },
              { name: 'Elite', price: '99', features: ['All Pro Features', 'Unlimited Personal Training', 'Nutrition Coaching', 'Priority Booking'] }
            ].map((plan, i) => (
              <div key={i} className={`rounded-xl p-8 ${plan.highlight ? 'bg-red-600 scale-105' : 'bg-gray-800'} border ${plan.highlight ? 'border-red-400' : 'border-gray-700'}`}>
                <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-5xl font-bold">${plan.price}</span>
                  <span className="text-gray-300">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center">
                      <span className="text-green-400 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-lg font-bold transition ${plan.highlight ? 'bg-white text-red-600 hover:bg-gray-100' : 'bg-red-600 hover:bg-red-700'}`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join hundreds of members transforming their lives at Fitness Forge.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-4 rounded-lg bg-gray-800 border border-gray-700 focus:border-red-500 outline-none text-white"
            />
            <button className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-lg font-bold transition">
              Get Free Pass
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-8 px-6">
        <div className="container mx-auto text-center text-gray-400">
          <p>&copy; 2026 Fitness Forge. All rights reserved.</p>
          <p className="mt-2">123 Strength St, Muscle City, FC 12345 | (555) 123-4567</p>
        </div>
      </footer>
    </div>
  )
}
