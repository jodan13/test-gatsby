import React from 'react'
function Masonry({children, className}) {
  const container = React.useRef(null)
  React.useEffect(() => {
    const Grid = require('masonry-layout')
    const grid = new Grid(container.current, { itemSelector: '.showcase__item' })
    return () => grid.destroy()
  }, [])
  return <div ref={container} className={className}>{children}</div>
}

const IndexPage = ({ data }) => (
    <Masonry className="showcase">
      {data.works.map((work) => (
        <div key={work.id} className="showcase__item">
          <figure className="card">
            <a href={`/works/${work.slug}`} className="card__image">
              <img {...work.image} />
            </a>
            <figcaption className="card__caption">
              <h6 className="card__title">
                <a href={`/works/${work.slug}`}>{work.title}</a>
              </h6>
              <div className="card__description">
                <p>{work.excerpt}</p>
              </div>
            </figcaption>
          </figure>
        </div>
      ))}
    </Masonry>
)

export default IndexPage

