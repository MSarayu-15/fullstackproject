import React from 'react'
import { motion } from 'framer-motion'

export default function QuestionCard({ question, currentQuestion, totalQuestions, options, onSelect }) {
  const progress = ((currentQuestion + 1) / totalQuestions) * 100

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      <div className="glass-effect p-8 rounded-2xl shadow-2xl">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-white">Question {currentQuestion + 1}/{totalQuestions}</span>
            <span className="text-sm font-semibold text-white">{Math.round(progress)}%</span>
          </div>
          <motion.div
            className="w-full h-2 bg-white/20 rounded-full overflow-hidden"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-indigo-400 to-pink-400"
            />
          </motion.div>
        </div>

        {/* Question */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-2xl md:text-3xl font-bold text-white mb-8 leading-tight"
        >
          {question}
        </motion.h2>

        {/* Options */}
        <div className="space-y-4">
          {options.map((option, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              whileHover={{ scale: 1.02, x: 10 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(index)}
              className="w-full p-4 text-left bg-white/10 hover:bg-white/20 border-2 border-white/30 hover:border-white/50 rounded-lg text-white font-semibold transition-all group"
            >
              <span className="flex items-center gap-3">
                <span className="w-8 h-8 flex items-center justify-center rounded-full border-2 border-white/50 group-hover:border-white group-hover:bg-white/20 transition-all">
                  {String.fromCharCode(65 + index)}
                </span>
                <span>{option}</span>
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
