import { useState } from 'react'
import './App.css'

function App() {
  // State: Store the input value and the list of tasks
  const [inputValue, setInputValue] = useState('')
  const [tasks, setTasks] = useState([])

  // Add task function
  const addTask = () => {
    if (inputValue.trim() !== '') {
      setTasks([...tasks, { id: Date.now(), text: inputValue }])
      setInputValue('')
    }
  }

  // Delete task function
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  // Handle Enter key press
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      addTask()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-4xl font-bold text-center text-purple-600 mb-2">
            Task Manager
          </h1>
          <p className="text-center text-gray-600">
            Stay organized and get things done
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Enter a new task..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <button
              onClick={addTask}
              className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition duration-200 ease-in-out transform hover:scale-105"
            >
              Add
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            💡 Tip: Press Enter to add a task quickly
          </p>
        </div>

        {/* List Section */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Tasks</h2>

          {tasks.length === 0 ? (
            <p className="text-center text-gray-400 py-8">
              No tasks yet. Add one to get started! 🚀
            </p>
          ) : (
            <ul className="space-y-3">
              {tasks.map((task, index) => (
                <li
                  key={task.id}
                  className="flex items-center justify-between bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition duration-150"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                      {index + 1}
                    </span>
                    <span className="text-gray-700">{task.text}</span>
                  </div>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition duration-200 ease-in-out transform hover:scale-105"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}

          {/* Task Count */}
          {tasks.length > 0 && (
            <div className="mt-6 pt-4 border-t border-gray-300">
              <p className="text-center text-lg font-semibold text-purple-600">
                📋 You have {tasks.length} pending task{tasks.length !== 1 ? 's' : ''}.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
