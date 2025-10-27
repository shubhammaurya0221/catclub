import React from 'react'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

const Navigation = (props) => {
  return (
    <>
      <div className="navigation-container1">
        <div className="navigation-container2">
          <div className="navigation-container3">
            <Script
              html={`<style>
@media (prefers-reduced-motion: reduce) {
.navigation-link, .navigation-action-link, .navigation-toggle, .navigation-links, .navigation-actions, .navigation-overlay {
  animation: none;
  transition: none;
}
.navigation-link::before {
  transition: none;
}
}
</style>`}
            ></Script>
          </div>
        </div>
        <nav
          id="navigation-main"
          aria-label="Main navigation"
          className="navigation"
        >
          <div className="navigation-container">
            <a href="/">
              <div aria-label="CatClub - Home" className="navigation-logo">
                <div className="navigation-logo-icon">
                  <svg
                    fill="none"
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    viewBox="0 0 32 32"
                  >
                    <rect
                      rx="8"
                      fill="currentColor"
                      width="32"
                      height="32"
                      opacity="0.1"
                    ></rect>
                    <path d="M16 8L20 12H12L16 8Z" fill="currentColor"></path>
                    <path
                      d="M10 14H22V24C22 24.5523 21.5523 25 21 25H11C10.4477 25 10 24.5523 10 24V14Z"
                      fill="currentColor"
                    ></path>
                    <circle
                      r="1.5"
                      cx="14"
                      cy="18"
                      fill="var(--color-surface)"
                    ></circle>
                    <circle
                      r="1.5"
                      cx="18"
                      cy="18"
                      fill="var(--color-surface)"
                    ></circle>
                  </svg>
                </div>
                <span className="navigation-logo-text">CatClub</span>
              </div>
            </a>
            <div id="navigation-links" className="navigation-links">
              <a href="#question-bank">
                <div className="navigation-link">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                    className="navigation-link-icon"
                  >
                    <path
                      d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  <span>Question Bank</span>
                </div>
              </a>
              <a href="#mock-tests">
                <div className="navigation-link">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                    className="navigation-link-icon"
                  >
                    <path
                      d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5V2m-1 0h7m-1 14h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  <span>Mock Tests</span>
                </div>
              </a>
              <a href="#forums">
                <div className="navigation-link">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                    className="navigation-link-icon"
                  >
                    <circle
                      r="1"
                      cx="12.1"
                      cy="12.1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></circle>
                  </svg>
                  <span>Forums</span>
                </div>
              </a>
              <a href="#about">
                <div className="navigation-link">
                  <span>About</span>
                </div>
              </a>
              <a href="#pricing">
                <div className="navigation-link">
                  <span>Pricing</span>
                </div>
              </a>
            </div>
            <div className="navigation-actions">
              <a href="#login">
                <div className="navigation-action-link">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                    className="navigation-action-icon"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                      <circle r="4" cx="12" cy="7"></circle>
                    </g>
                  </svg>
                  <span>Login</span>
                </div>
              </a>
              <button className="btn-primary navigation-cta btn">
                Get Started
              </button>
            </div>
            <button
              id="navigation-toggle"
              aria-label="Toggle navigation menu"
              aria-controls="navigation-links"
              aria-expanded="false"
              className="navigation-toggle"
            >
              <svg
                width="24"
                xmlns="http://www.w3.org/2000/svg"
                height="24"
                viewBox="0 0 24 24"
                className="navigation-navigation-toggle-icon1 navigation-toggle-icon-open"
              >
                <path
                  d="M4 5h16M4 12h16M4 19h16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
              <svg
                width="24"
                xmlns="http://www.w3.org/2000/svg"
                height="24"
                viewBox="0 0 24 24"
                className="navigation-navigation-toggle-icon2"
              >
                <path
                  d="M18 6L6 18M6 6l12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </button>
          </div>
          <div id="navigation-overlay" className="navigation-overlay"></div>
        </nav>
        <div className="navigation-container4">
          <div className="navigation-container5">
            <Script
              html={`<style>
        @keyframes navigation-fade-in {from {opacity: 0;
transform: translateY(-10px);}
to {opacity: 1;
transform: translateY(0);}}
        </style> `}
            ></Script>
          </div>
        </div>
        <div className="navigation-container6">
          <div className="navigation-container7">
            <Script
              html={`<script defer data-name="navigation">
(function(){
  const navigationToggle = document.getElementById("navigation-toggle")
  const navigationLinks = document.getElementById("navigation-links")
  const navigationOverlay = document.getElementById("navigation-overlay")
  const navigationActions = document.querySelector(".navigation-actions")

  function toggleMobileMenu() {
    const isExpanded = navigationToggle.getAttribute("aria-expanded") === "true"

    navigationToggle.setAttribute("aria-expanded", !isExpanded)
    navigationLinks.classList.toggle("navigation-links-active")
    navigationActions.classList.toggle("navigation-actions-active")
    navigationOverlay.classList.toggle("navigation-overlay-active")

    // Prevent body scroll when menu is open
    if (!isExpanded) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
  }

  function closeMobileMenu() {
    navigationToggle.setAttribute("aria-expanded", "false")
    navigationLinks.classList.remove("navigation-links-active")
    navigationActions.classList.remove("navigation-actions-active")
    navigationOverlay.classList.remove("navigation-overlay-active")
    document.body.style.overflow = ""
  }

  // Toggle menu on button click
  navigationToggle.addEventListener("click", toggleMobileMenu)

  // Close menu when overlay is clicked
  navigationOverlay.addEventListener("click", closeMobileMenu)

  // Close menu when a link is clicked (mobile only)
  const allNavigationLinks =
    navigationLinks.querySelectorAll(".navigation-link")
  allNavigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 767) {
        closeMobileMenu()
      }
    })
  })

  // Close menu on window resize if switching to desktop
  let resizeTimer
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(() => {
      if (window.innerWidth > 767) {
        closeMobileMenu()
      }
    }, 250)
  })

  // Handle escape key to close menu
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      navigationToggle.getAttribute("aria-expanded") === "true"
    ) {
      closeMobileMenu()
      navigationToggle.focus()
    }
  })
})()
</script>`}
            ></Script>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .navigation-container1 {
            display: contents;
          }
          .navigation-container2 {
            display: none;
          }
          .navigation-container3 {
            display: contents;
          }
          .navigation-navigation-toggle-icon1 {
            width: 24px;
            height: 24px;
            transition: opacity var(--animation-duration-fast)
              var(--animation-curve-primary);
          }
          .navigation-navigation-toggle-icon2 {
            width: 24px;
            height: 24px;
            opacity: 0;
            position: absolute;
            transition: opacity var(--animation-duration-fast)
              var(--animation-curve-primary);
          }
          .navigation-container4 {
            display: none;
          }
          .navigation-container5 {
            display: contents;
          }
          .navigation-container6 {
            display: none;
          }
          .navigation-container7 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default Navigation
