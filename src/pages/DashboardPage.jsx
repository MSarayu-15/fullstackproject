import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Brain, TrendingUp, Sparkles } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function DashboardPage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Quiz',
      description: 'Take our intelligent career quiz tailored to your interests'
    },
    {
      icon: TrendingUp,
      title: 'Career Analysis',
      description: 'Get detailed insights into careers that match your profile'
    },
    {
      icon: Sparkles,
      title: 'Recommendations',
      description: 'Discover recommended careers in 4 major categories'
    }
  ]

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-effect p-8 md:p-12 rounded-2xl mb-12 text-center"
        >
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Welcome, {user?.name}! 👋
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-100 text-lg mb-8 max-w-2xl mx-auto"
          >
            Discover your ideal career path with our comprehensive career guidance system. Answer a series of questions and get personalized recommendations based on your interests and strengths.
          </motion.p>
        </motion.div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-effect p-6 rounded-xl"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="inline-block mb-4"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-400 to-pink-400 flex items-center justify-center">
                    <Icon className="text-white" size={32} />
                  </div>
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-200">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="glass-effect p-8 md:p-12 rounded-2xl text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Find Your Career?</h2>
          <p className="text-gray-100 mb-8 max-w-2xl mx-auto">
            Take our career quiz to get personalized recommendations. The quiz typically takes 5-10 minutes to complete.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/quiz')}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-bold rounded-lg hover:opacity-90 transition text-lg"
          >
            Start Career Quiz
            <ArrowRight size={24} />
          </motion.button>
        </motion.div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="grid md:grid-cols-2 gap-6 mt-12"
        >
          <div className="glass-effect p-6 rounded-xl">
            <h3 className="text-xl font-bold text-white mb-3">📊 How It Works</h3>
            <ul className="space-y-2 text-gray-200">
              <li>✓ Answer 10 career-related questions</li>
              <li>✓ We analyze your answers</li>
              <li>✓ Get personalized career recommendations</li>
              <li>✓ Learn required skills for each career</li>
            </ul>
          </div>
          <div className="glass-effect p-6 rounded-xl">
            <h3 className="text-xl font-bold text-white mb-3">🎯 Career Categories</h3>
            <ul className="space-y-2 text-gray-200">
              <li>💻 Technology</li>
              <li>🎨 Design</li>
              <li>📈 Business</li>
              <li>🏥 Healthcare</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
