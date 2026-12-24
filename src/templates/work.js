import React from 'react'
import Slider from 'react-slick'

export default ({ data }) => (
    <article className="sheet">
      <div className="sheet__inner">
        <h1 className="sheet__title">{data.work.title}</h1>
        <p className="sheet__lead">{data.work.excerpt}</p>
        <div className="sheet__slider">
          <Slider infinite={true} slidesToShow={2} arrows>
            {data.work.gallery.map((fluid) => (
              <img alt={data.work.title} key={fluid.src} src={fluid.src} />
            ))}
          </Slider>
        </div>
        <div
          className="sheet__body"
          dangerouslySetInnerHTML={{
            __html: data.work.description,
          }}
        />
        <div className="sheet__gallery">
          <img {...data.work.image} />
        </div>
      </div>
    </article>
)

