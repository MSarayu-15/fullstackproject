import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Brain, Target } from 'lucide-react'

export default function HomePage() {
  const navigate = useNavigate()

  const features = [
    {
      icon: Brain,
      title: 'Smart Career Quiz',
      description: 'AI-powered questionnaire that analyzes your interests and skills'
    },
    {
      icon: Target,
      title: 'Personalized Results',
      description: 'Get detailed career recommendations tailored to your profile'
    },
    {
      icon: Sparkles,
      title: 'Career Insights',
      description: 'Learn about required skills and career paths for each option'
    }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex-1 flex items-center justify-center px-4 py-20"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Discover Your<br />
              <span className="bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
                Perfect Career
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto"
          >
            Take our intelligent career guidance quiz and find the perfect career path that matches your interests, skills, and aspirations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/register')}
              className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-bold rounded-lg hover:opacity-90 transition flex items-center justify-center gap-2 text-lg"
            >
              Get Started
              <ArrowRight size={24} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/login')}
              className="px-8 py-4 bg-white/20 hover:bg-white/30 text-white font-bold rounded-lg border-2 border-white/30 transition text-lg"
            >
              Sign In
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Features Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="px-4 py-20 bg-white/5 backdrop-blur-sm"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">Why Choose Us?</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="glass-effect p-8 rounded-2xl text-center group"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="inline-block mb-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-400 to-pink-400 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-indigo-500/50 transition">
                      <Icon className="text-white" size={32} />
                    </div>
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-200">{feature.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="px-4 py-20 text-center"
      >
        <h3 className="text-3xl font-bold text-white mb-6">Ready to Start Your Journey?</h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/register')}
          className="px-12 py-4 bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-bold rounded-lg hover:opacity-90 transition flex items-center justify-center gap-2 mx-auto text-lg"
        >
          Begin Your Career Discovery
          <ArrowRight size={24} />
        </motion.button>
      </motion.div>
    </div>
  )
}
