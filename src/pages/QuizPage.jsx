import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import QuestionCard from '../components/QuestionCard'

const questions = [
  {
    question: 'Do you enjoy working with code and solving technical problems?',
    options: [
      'Absolutely, I love coding',
      'Somewhat, but I prefer other things',
      'Not really, I prefer creative work',
      'I prefer working with people'
    ],
    scores: { Technology: 4, Design: 1, Business: 1, Healthcare: 0 }
  },
  {
    question: 'Which type of work environment appeals to you most?',
    options: [
      'Office with computers and tech',
      'Creative studio with design tools',
      'Corporate office with meetings',
      'Hospital or healthcare facility'
    ],
    scores: { Technology: 3, Design: 4, Business: 3, Healthcare: 4 }
  },
  {
    question: 'How do you feel about visual design and aesthetics?',
    options: [
      'I create things for beauty',
      'I appreciate design but don\'t create it',
      'Design is not my priority',
      'I focus on functionality'
    ],
    scores: { Design: 4, Technology: 2, Business: 1, Healthcare: 1 }
  },
  {
    question: 'Do you enjoy working with data and analytics?',
    options: [
      'Yes, data fascinates me',
      'Sometimes, but I prefer creativity',
      'Not particularly interested',
      'Only for healthcare purposes'
    ],
    scores: { Business: 4, Technology: 3, Design: 0, Healthcare: 2 }
  },
  {
    question: 'How important is helping others in your career?',
    options: [
      'Very important, it\'s my main goal',
      'Somewhat important',
      'Not particularly important',
      'I prefer technical contribution'
    ],
    scores: { Healthcare: 4, Business: 2, Design: 1, Technology: 1 }
  },
  {
    question: 'What\'s your preferred problem-solving approach?',
    options: [
      'Writing code and algorithms',
      'Creating visual solutions',
      'Analyzing business metrics',
      'Finding medical solutions'
    ],
    scores: { Technology: 4, Design: 4, Business: 4, Healthcare: 4 }
  },
  {
    question: 'How do you feel about innovation and staying updated?',
    options: [
      'I love new tech and trends',
      'I enjoy new design trends',
      'I follow business trends',
      'I stay updated on medical advances'
    ],
    scores: { Technology: 4, Design: 3, Business: 3, Healthcare: 4 }
  },
  {
    question: 'Which of these skills do you value most?',
    options: [
      'Programming and debugging',
      'Creativity and communication',
      'Leadership and strategy',
      'Scientific knowledge'
    ],
    scores: { Technology: 4, Design: 4, Business: 4, Healthcare: 4 }
  },
  {
    question: 'What\'s your ideal work project?',
    options: [
      'Building innovative apps',
      'Designing user experiences',
      'Growing a business',
      'Providing patient care'
    ],
    scores: { Technology: 4, Design: 4, Business: 4, Healthcare: 4 }
  },
  {
    question: 'How important is financial success in your career?',
    options: [
      'Very important, I want high income',
      'Moderately important',
      'Less important than fulfillment',
      'I prioritize helping over earnings'
    ],
    scores: { Technology: 3, Business: 4, Design: 2, Healthcare: 2 }
  }
]

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [scores, setScores] = useState({
    Technology: 0,
    Design: 0,
    Business: 0,
    Healthcare: 0
  })
  const navigate = useNavigate()

  const handleAnswer = (optionIndex) => {
    const question = questions[currentQuestion]
    const newScores = { ...scores }
    
    Object.keys(question.scores).forEach(category => {
      newScores[category] += question.scores[category] * (optionIndex === optionIndex ? 1 : 0)
    })
    
    // Update scores properly
    const updatedScores = { ...scores }
    Object.keys(question.scores).forEach(category => {
      updatedScores[category] += question.scores[category]
    })
    
    setScores(updatedScores)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      localStorage.setItem('quizScores', JSON.stringify(updatedScores))
      navigate('/results')
    }
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const question = questions[currentQuestion]

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <AnimatePresence mode="wait">
          <QuestionCard
            key={currentQuestion}
            question={question.question}
            currentQuestion={currentQuestion}
            totalQuestions={questions.length}
            options={question.options}
            onSelect={handleAnswer}
          />
        </AnimatePresence>

        {/* Navigation Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex gap-4 mt-8 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="flex items-center gap-2 px-6 py-3 bg-white/20 hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition"
          >
            <ChevronLeft size={20} />
            Previous
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNext}
            disabled={currentQuestion === questions.length - 1}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-pink-500 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition"
          >
            Next
            <ChevronRight size={20} />
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
