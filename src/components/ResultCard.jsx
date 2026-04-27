import React from 'react'
import { motion } from 'framer-motion'
import { Code, Palette, TrendingUp, Heart } from 'lucide-react'

const careerIcons = {
  'Technology': Code,
  'Design': Palette,
  'Business': TrendingUp,
  'Healthcare': Heart,
}

export default function ResultCard({ result }) {
  const IconComponent = careerIcons[result.category] || Code

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="glass-effect p-8 rounded-2xl shadow-2xl max-w-2xl mx-auto"
    >
      <motion.div
        initial={{ y: -20 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-center mb-8"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="inline-block mb-4"
        >
          <div className="w-20 h-20 rounded-full bg-gradient-to-r from-indigo-400 to-pink-400 flex items-center justify-center">
            <IconComponent size={40} className="text-white" />
          </div>
        </motion.div>

        <h2 className="text-4xl font-bold text-white mb-2">{result.title}</h2>
        <p className="text-indigo-200 text-lg font-semibold mb-4">{result.category} Track</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="space-y-6"
      >
        {/* Description */}
        <div>
          <h3 className="text-xl font-bold text-white mb-2">About This Career</h3>
          <p className="text-gray-100 leading-relaxed">{result.description}</p>
        </div>

        {/* Skills Required */}
        <div>
          <h3 className="text-xl font-bold text-white mb-3">Required Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {result.skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                className="flex items-center gap-2 text-gray-100"
              >
                <span className="w-2 h-2 rounded-full bg-indigo-400" />
                {skill}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Match Score */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-indigo-500/20 to-pink-500/20 border border-indigo-400/30 rounded-lg p-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-white font-semibold">Match Score</span>
            <span className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
              {result.score}%
            </span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
