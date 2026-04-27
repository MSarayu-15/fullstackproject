import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RotateCcw, Home } from 'lucide-react'
import ResultCard from '../components/ResultCard'

const careerData = {
  Technology: {
    title: 'Software Developer',
    category: 'Technology',
    description: 'As a Software Developer, you\'ll create innovative applications and solve complex technical problems. You\'ll work with modern technologies, collaborate with teams, and have opportunities to impact millions of users worldwide.',
    skills: [
      'Programming Languages (Python, JavaScript, Java)',
      'Problem Solving',
      'Database Design',
      'API Development',
      'Version Control (Git)',
      'Cloud Technologies (AWS, Azure)',
      'Testing & Debugging',
      'System Design'
    ]
  },
  Design: {
    title: 'UI/UX Designer',
    category: 'Design',
    description: 'As a UI/UX Designer, you\'ll create beautiful and intuitive digital experiences. You\'ll combine aesthetics with functionality to design interfaces that users love, using latest design tools and methodologies.',
    skills: [
      'Design Tools (Figma, Adobe XD)',
      'User Research',
      'Wireframing',
      'Prototyping',
      'Visual Design',
      'Color Theory',
      'Typography',
      'User Testing'
    ]
  },
  Business: {
    title: 'Business Analyst',
    category: 'Business',
    description: 'As a Business Analyst, you\'ll bridge the gap between business needs and technical solutions. You\'ll analyze market trends, optimize processes, and drive strategic growth through data-driven insights.',
    skills: [
      'Data Analysis',
      'Market Research',
      'Business Acumen',
      'Communication',
      'Project Management',
      'Financial Analysis',
      'Strategic Planning',
      'Stakeholder Management'
    ]
  },
  Healthcare: {
    title: 'Healthcare Professional',
    category: 'Healthcare',
    description: 'As a Healthcare Professional, you\'ll directly impact lives by providing quality care and medical services. Whether as a doctor, nurse, or specialist, you\'ll make a meaningful difference in people\'s health and well-being.',
    skills: [
      'Medical Knowledge',
      'Patient Care',
      'Diagnostic Skills',
      'Attention to Detail',
      'Empathy',
      'Communication',
      'Crisis Management',
      'Continuous Learning'
    ]
  }
}

export default function ResultsPage() {
  const [result, setResult] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const savedScores = localStorage.getItem('quizScores')
    if (!savedScores) {
      navigate('/quiz')
      return
    }

    const scores = JSON.parse(savedScores)
    const categories = Object.keys(scores)
    const topCategory = categories.reduce((prev, current) =>
      scores[prev] > scores[current] ? prev : current
    )

    const maxScore = Math.max(...categories.map(cat => scores[cat]))
    const matchPercentage = Math.round((maxScore / 40) * 100)

    setResult({
      ...careerData[topCategory],
      score: matchPercentage,
      scores: scores
    })
  }, [navigate])

  const handleRetakeQuiz = () => {
    localStorage.removeItem('quizScores')
    navigate('/quiz')
  }

  const handleDashboard = () => {
    navigate('/dashboard')
  }

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full"
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Your Career Recommendation</h1>
          <p className="text-gray-200 text-lg">Based on your quiz results</p>
        </motion.div>

        {/* Result Card */}
        <div className="mb-12">
          <ResultCard result={result} />
        </div>

        {/* Score Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-effect p-8 rounded-2xl mb-8"
        >
          <h3 className="text-2xl font-bold text-white mb-6">Category Scores</h3>
          <div className="space-y-4">
            {Object.entries(result.scores).map(([category, score], index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <div className="flex justify-between mb-2">
                  <span className="text-white font-semibold">{category}</span>
                  <span className="text-indigo-300">{score}/40</span>
                </div>
                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(score / 40) * 100}%` }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 1 }}
                    className="h-full bg-gradient-to-r from-indigo-400 to-pink-400"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col md:flex-row gap-4 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRetakeQuiz}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-white/20 hover:bg-white/30 text-white font-bold rounded-lg transition"
          >
            <RotateCcw size={20} />
            Retake Quiz
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDashboard}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-bold rounded-lg hover:opacity-90 transition"
          >
            <Home size={20} />
            Back to Dashboard
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
