import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Activity, Heart, Flame, Target, Clock, Trophy, Zap, Dumbbell } from 'lucide-react'

function App() {
  const [exercises, setExercises] = useState([
    { id: 1, name: 'Morning Yoga', duration: 30, calories: 150, accuracy: 92, completed: true },
    { id: 2, name: 'HIIT Workout', duration: 45, calories: 350, accuracy: 88, completed: true },
    { id: 3, name: 'Core Strength', duration: 20, calories: 120, accuracy: 85, completed: false },
    { id: 4, name: 'Evening Stretch', duration: 15, calories: 50, accuracy: 95, completed: false },
  ])
  const [isTracking, setIsTracking] = useState(true)
  const [heartRate, setHeartRate] = useState(72)

  useEffect(() => {
    const interval = setInterval(() => {
      if (isTracking) {
        setHeartRate(prev => Math.max(60, Math.min(160, prev + (Math.random() - 0.5) * 10)))
      }
    }, 2000)
    return () => clearInterval(interval)
  }, [isTracking])

  const getAccuracyColor = (accuracy) => {
    if (accuracy > 90) return 'from-green-500 to-emerald-500'
    if (accuracy > 75) return 'from-yellow-500 to-amber-500'
    return 'from-red-500 to-orange-500'
  }

  const totalCalories = exercises.reduce((acc, e) => acc + e.calories, 0)
  const totalDuration = exercises.reduce((acc, e) => acc + e.duration, 0)
  const avgAccuracy = exercises.reduce((acc, e) => acc + e.accuracy, 0) / exercises.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-pink-900/20 to-slate-900 p-4 sm:p-8">
      <div className="demo-notice" role="status" aria-live="polite"><strong>Local demo · synthetic data.</strong> Sample exercise and heart-rate metrics; no body sensing or exercise safety assessment. <button type="button" onClick={() => setIsTracking(v => !v)} aria-pressed={!isTracking}>{isTracking ? 'Pause simulation' : 'Resume simulation'}</button></div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-4"
          >
            VibeFit
          </motion.h1>
          <p className="text-gray-400 text-lg">Motion-Tracked Yoga and Fitness Trainer Dashboard</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-8 min-w-0">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="lg:col-span-1 min-w-0 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Heart className="w-5 h-5 text-pink-400" />
                Live Metrics
              </h2>
              
              <div className="text-center mb-6">
                <motion.div
                  animate={{ scale: isTracking ? [1, 1.1, 1] : 1 }}
                  transition={{ duration: 1, repeat: isTracking ? Infinity : 0 }}
                  className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center mb-4"
                >
                  <Activity className="w-12 h-12 text-white" />
                </motion.div>
                <div className="text-5xl font-bold mb-2">{Math.round(heartRate)}</div>
                <div className="text-gray-400">BPM</div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-pink-400" />
                    <span className="text-sm">Calories</span>
                  </div>
                  <span className="text-pink-400 text-sm">{totalCalories}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-purple-400" />
                    <span className="text-sm">Duration</span>
                  </div>
                  <span className="text-purple-400 text-sm">{totalDuration} min</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-indigo-400" />
                    <span className="text-sm">Motion Tracking</span>
                  </div>
                  <span className={(isTracking ? 'text-green-400' : 'text-gray-400') + ' text-sm'}>
                    {isTracking ? 'Active' : 'Paused'}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-pink-400" />
                Today's Goals
              </h2>
              
              <div className="space-y-2">
                <div className="p-3 bg-pink-500/10 rounded-lg border border-pink-500/20">
                  <div className="text-sm font-medium">Calorie Goal</div>
                  <div className="text-lg font-bold text-pink-400">{totalCalories}/500</div>
                </div>
                <div className="p-3 bg-purple-500/10 rounded-lg border border-purple-500/20">
                  <div className="text-sm font-medium">Exercise Time</div>
                  <div className="text-lg font-bold text-purple-400">{totalDuration}/60 min</div>
                </div>
                <div className="p-3 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
                  <div className="text-sm font-medium">Streak</div>
                  <div className="text-lg font-bold text-indigo-400">7 days</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-w-0 lg:col-span-2"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Dumbbell className="w-5 h-5 text-pink-400" />
                Workout Sessions
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {exercises.map((exercise) => (
                  <motion.div
                    key={exercise.id}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 bg-white/5 rounded-xl border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium">{exercise.name}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${exercise.completed ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
                        {exercise.completed ? 'Completed' : 'Pending'}
                      </span>
                    </div>

                    <div className="space-y-2 mb-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Duration</span>
                        <span className="text-pink-400">{exercise.duration} min</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Calories</span>
                        <span className="text-purple-400">{exercise.calories}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Accuracy</span>
                        <span className="text-indigo-400">{exercise.accuracy}%</span>
                      </div>
                    </div>

                    <div className="w-full bg-white/10 rounded-full h-2 mb-3">
                      <motion.div
                        className={`h-2 rounded-full bg-gradient-to-r ${getAccuracyColor(exercise.accuracy)}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${exercise.accuracy}%` }}
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => exercise.completed ? window.alert('Sample exercise record only.') : setExercises(prev => prev.map(item => item.id === exercise.id ? {...item, completed:true} : item))}
                    className="w-full py-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl font-semibold hover:from-pink-600 hover:to-purple-600 transition-all"
                    >
                      {exercise.completed ? 'Review demo' : 'Mark sample complete'}
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-pink-400">{exercises.length}</div>
            <div className="text-gray-400 text-sm">Total Exercises</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-purple-400">{totalCalories}</div>
            <div className="text-gray-400 text-sm">Calories Burned</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white-10">
            <div className="text-2xl font-bold text-indigo-400">AR</div>
            <div className="text-gray-400 text-sm">Motion Tracking</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white-10">
            <div className="text-2xl font-bold text-green-400">{avgAccuracy.toFixed(0)}%</div>
            <div className="text-gray-400 text-sm">Avg Accuracy</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
