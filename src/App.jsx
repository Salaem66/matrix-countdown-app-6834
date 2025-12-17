import React from 'react'
import { motion } from 'framer-motion'
import { Clock, Play, Pause, Refresh } from 'lucide-react'

const App = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-black text-green-500">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="p-8 bg-black/50 rounded-lg shadow-lg"
      >
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold">Matrix Countdown</h1>
          <div className="flex space-x-4">
            <button className="p-2 rounded-full hover:bg-green-500/20 transition-colors">
              <Play size={24} />
            </button>
            <button className="p-2 rounded-full hover:bg-green-500/20 transition-colors">
              <Pause size={24} />
            </button>
            <button className="p-2 rounded-full hover:bg-green-500/20 transition-colors">
              <Refresh size={24} />
            </button>
          </div>
        </div>
        <div className="flex items-center justify-center text-8xl font-bold">
          <Clock size={64} className="mr-4" />
          <span>00:00:00</span>
        </div>
      </motion.div>
    </div>
  )
}

export default App