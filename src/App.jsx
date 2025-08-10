import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [length, setLength] = useState(8)
  const [isNumbersAllowed, setIsNumbersAllowed] = useState(false)
  const [isCharactersAllowed, setIsCharactersAllowed] = useState(false)
  const [Password, setPassword] = useState("")

  const passwordGenerator = useCallback(() => {
    let characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if (isNumbersAllowed) characters = characters + "0123456789"
    if (isCharactersAllowed) characters = characters + "!@#$%^&*()_+[]{}|;:,.<>?/~`"
    let password = ""
    for (let i = 1; i <= length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length + 1);
      password = password + characters[randomIndex]
    }
    setPassword(password)
  }, [count, length, isNumbersAllowed, isCharactersAllowed, Password])

  const passwordRef = useRef(null)

  useEffect(() => {
    passwordGenerator()
  }, [length, isNumbersAllowed, isCharactersAllowed])

  const CopyToClipboard = useCallback(() => {
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(Password)
  }, [Password])

  return (
    <>
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-purple-900 via-gray-900 to-black p-4">
        <div className="bg-gray-800/80 backdrop-blur-md p-6 rounded-xl shadow-[0_0_40px_rgba(139,92,246,0.4)] w-full max-w-md border border-gray-700">
          <h1 className="text-3xl font-extrabold text-center text-white mb-6 tracking-wide">
            Password Generator
          </h1>

          {/* Password Display */}
          <div className="flex mb-6">
            <input
              type="text"
              value={Password}
              ref={passwordRef}
              readOnly
              className="flex-grow p-3 rounded-l-lg border border-gray-700 bg-gray-900 text-white text-lg focus:outline-none"
              placeholder="Password"
            />
            <button
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-r-lg font-medium transition-all duration-200"
              onClick={CopyToClipboard}
            >
              Copy
            </button>
          </div>

          {/* Length Slider */}
          <div className="flex items-center gap-4 mb-6">
            <input
              type="range"
              min={6}
              max={50}
              value={length}
              className="flex-grow accent-indigo-500"
              onChange={(e) => setLength(e.target.value)}
            />
            <label className="text-white font-medium">
              Length: <span className="text-indigo-400">{length}</span>
            </label>
          </div>

          {/* Checkboxes */}
          <div className="flex flex-col gap-3 mb-6">
            <label className="flex items-center gap-2 text-white">
              <input
                type="checkbox"
                defaultChecked={isNumbersAllowed}
                onChange={() => setIsNumbersAllowed((prev) => !prev)}
                className="w-4 h-4 accent-indigo-500"
              />
              Numbers Allowed
            </label>

            <label className="flex items-center gap-2 text-white">
              <input
                type="checkbox"
                defaultChecked={isCharactersAllowed}
                onChange={() => setIsCharactersAllowed((prev) => !prev)}
                className="w-4 h-4 accent-indigo-500"
              />
              Characters Allowed
            </label>
          </div>

          {/* Generate Button */}
          <button
            onClick={passwordGenerator}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold text-lg transition-all duration-200"
          >
            Generate Password
          </button>
        </div>
      </div>
    </>
  )
}

export default App
