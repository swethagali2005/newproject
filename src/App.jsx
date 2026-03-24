import { useState } from 'react'

function App() {
  const [password, setPassword] = useState('')
  const [strength, setStrength] = useState({
    score: 0,
    text: 'Very Weak',
    color: '#ff4444'
  })

  const checkStrength = (pwd) => {
    let score = 0
    
    if (pwd.length >= 8) score += 1
    if (pwd.length >= 12) score += 1
    
    if (/[a-z]/.test(pwd)) score += 1
    if (/[A-Z]/.test(pwd)) score += 1
    if (/[0-9]/.test(pwd)) score += 1
    if (/[^a-zA-Z0-9]/.test(pwd)) score += 1
    
    if (score <= 2) return { score, text: 'Very Weak', color: '#ff4444' }
    if (score === 3) return { score, text: 'Weak', color: '#ff8844' }
    if (score === 4) return { score, text: 'Medium', color: '#ffcc44' }
    if (score === 5) return { score, text: 'Strong', color: '#88ff44' }
    return { score, text: 'Very Strong', color: '#44ff44' }
  }

  const handleChange = (e) => {
    const newPassword = e.target.value
    setPassword(newPassword)
    setStrength(checkStrength(newPassword))
  }

  const getStrengthWidth = () => {
    return (strength.score / 6) * 100
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Password Strength Checker</h1>
        
        <div className="input-group">
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={handleChange}
            className="password-input"
          />
          {password && (
            <button 
              className="clear-btn"
              onClick={() => {
                setPassword('')
                setStrength({ score: 0, text: 'Very Weak', color: '#ff4444' })
              }}
            >
              ✕
            </button>
          )}
        </div>

        {password && (
          <div className="strength-section">
            <div className="strength-bar-container">
              <div 
                className="strength-bar" 
                style={{ 
                  width: `${getStrengthWidth()}%`,
                  backgroundColor: strength.color
                }}
              />
            </div>
            
            <div className="strength-info">
              <span className="strength-text" style={{ color: strength.color }}>
                Strength: {strength.text}
              </span>
              <span className="strength-score">
                Score: {strength.score}/6
              </span>
            </div>

            <div className="requirements">
              <h3>Password Requirements:</h3>
              <ul>
                <li className={password.length >= 8 ? 'met' : 'unmet'}>
                  {password.length >= 8 ? '✓' : '○'} At least 8 characters
                </li>
                <li className={password.length >= 12 ? 'met' : 'unmet'}>
                  {password.length >= 12 ? '✓' : '○'} At least 12 characters (bonus)
                </li>
                <li className={/[a-z]/.test(password) ? 'met' : 'unmet'}>
                  {/[a-z]/.test(password) ? '✓' : '○'} Lowercase letters (a-z)
                </li>
                <li className={/[A-Z]/.test(password) ? 'met' : 'unmet'}>
                  {/[A-Z]/.test(password) ? '✓' : '○'} Uppercase letters (A-Z)
                </li>
                <li className={/[0-9]/.test(password) ? 'met' : 'unmet'}>
                  {/[0-9]/.test(password) ? '✓' : '○'} Numbers (0-9)
                </li>
                <li className={/[^a-zA-Z0-9]/.test(password) ? 'met' : 'unmet'}>
                  {/[^a-zA-Z0-9]/.test(password) ? '✓' : '○'} Special characters (!@#$% etc.)
                </li>
              </ul>
            </div>
          </div>
        )}

        {!password && (
          <div className="placeholder">
            <p>Enter a password to check its strength</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App