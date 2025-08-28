import { motion } from "framer-motion"
import "./App.css"

function App() {
  return (
    <div className="app">
      <motion.h1
        className="title"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        🌩️ Welcome to <span className="highlight">CodeCloud World</span> 🚀
      </motion.h1>
    </div>
  )
}

export default App
