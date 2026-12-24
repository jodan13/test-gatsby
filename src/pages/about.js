import React from 'react'

const About = ({ data: { about } }) => (
    <article className="sheet">
      <div className="sheet__inner">
        <h1 className="sheet__title">{about.title}</h1>
        <p className="sheet__lead">{about.subtitle}</p>
        <div className="sheet__gallery">
          <img {...about.photo} />
        </div>
        <div
          className="sheet__body"
          dangerouslySetInnerHTML={{
            __html: about.bio,
          }}
        />
      </div>
    </article>
)

export default About

