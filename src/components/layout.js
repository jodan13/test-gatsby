import React, { useState } from "react"

export default function Layout({ site, home, profiles, children }) {
  const [showMenu, setShowMenu] = useState(false)
  return (
        <div className={`container ${showMenu ? "is-open" : ""}`}>
          <div className="container__sidebar">
            <div className="sidebar">
              <h6 className="sidebar__title">
                <a href="/">{site.globalSeo.siteName}</a>
              </h6>
              <div
                className="sidebar__intro"
                dangerouslySetInnerHTML={{
                  __html:
                    home.intro
                }}
              />
              <ul className="sidebar__menu">
                <li>
                  <a href="/">Home</a>
                </li>
                <li>
                  <a href="/about">About</a>
                </li>
              </ul>
              <p className="sidebar__social">
                {profiles.map((profile) => (
                  <a
                    key={profile.profileType}
                    href={profile.url}
                    target="_blank" rel="noopener noreferrer"
                    className={`social social--${profile.profileType.toLowerCase()}`}
                  >
                    {" "}
                  </a>
                ))}
              </p>
              <div className="sidebar__copyright">
                {home.copyright}
              </div>
            </div>
          </div>
          <div className="container__body">
            <div className="container__mobile-header">
              <div className="mobile-header">
                <div className="mobile-header__menu">
                  <button
                    aria-label="Menu" aria-expanded={showMenu} onClick={e => {
                      e.preventDefault();
                      setShowMenu(!showMenu);
                    }}
                  />
                </div>
                <div className="mobile-header__logo">
                  <a href="/">{site.globalSeo.siteName}</a>
                </div>
              </div>
            </div>
            {children}
          </div>
        </div>
  )
}
