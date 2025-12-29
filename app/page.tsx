'use client'

import { useState } from 'react'

export default function Home() {
  const [isToggled, setIsToggled] = useState(false)

  const handleRegisterClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    setIsToggled(true)
  }

  const handleLoginClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    setIsToggled(false)
  }

  return (
    <>
      <div className={`auth-wrapper ${isToggled ? 'toggled' : ''}`}>
        <div className="background-shape"></div>
        <div className="secondary-shape"></div>
        
        <div className="credentials-panel signin">
          <h2 className="slide-element">Login</h2>
          <form action="#">
            <div className="field-wrapper slide-element">
              <input type="text" required />
              <label htmlFor="login-username">Username</label>
              <i className="fa-solid fa-user"></i>
            </div>

            <div className="field-wrapper slide-element">
              <input type="password" required />
              <label htmlFor="login-password">Password</label>
              <i className="fa-solid fa-lock"></i>
            </div>

            <div className="field-wrapper slide-element">
              <button className="submit-button" type="submit">Login</button>
            </div>

            <div className="switch-link slide-element">
              <p>
                Don&apos;t have an account? <br />{' '}
                <a href="#" className="register-trigger" onClick={handleRegisterClick}>
                  Sign Up
                </a>
              </p>
            </div>
          </form>
        </div>

        <div className="welcome-section signin">
          <h2 className="slide-element">WELCOME BACK!</h2>
        </div>

        <div className="credentials-panel signup">
          <h2 className="slide-element">Register</h2>
          <form action="#">
            <div className="field-wrapper slide-element">
              <input type="text" required />
              <label htmlFor="signup-username">Username</label>
              <i className="fa-solid fa-user"></i>
            </div>

            <div className="field-wrapper slide-element">
              <input type="email" required />
              <label htmlFor="signup-email">Email</label>
              <i className="fa-solid fa-envelope"></i>
            </div>

            <div className="field-wrapper slide-element">
              <input type="password" required />
              <label htmlFor="signup-password">Password</label>
              <i className="fa-solid fa-lock"></i>
            </div>

            <div className="field-wrapper slide-element">
              <button className="submit-button" type="submit">Register</button>
            </div>

            <div className="switch-link slide-element">
              <p>
                Already have an account? <br />{' '}
                <a href="#" className="login-trigger" onClick={handleLoginClick}>
                  Sign In
                </a>
              </p>
            </div>
          </form>
        </div>

        <div className="welcome-section signup">
          <h2 className="slide-element">WELCOME!</h2>
        </div>
      </div>
    </>
  )
}

