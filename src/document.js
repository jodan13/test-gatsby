import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './app'

export function documentFor(props, tags, fallback) {
  const head = tags.map(({tag, attributes, content}, key) => {
    if (tag === 'title') return <title key={key}>{content}</title>
    if (tag === 'meta' || tag === 'link') return React.createElement(tag, {...attributes, key})
    return null
  })
  const data = JSON.stringify(props).replaceAll('<','\\u003c')
  const markup = renderToString(<html lang="en"><head>
    <meta charSet="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/>
    {!tags.some(t => t.tag === 'title') && <title>{fallback}</title>}
    {head}<link rel="stylesheet" href="/style.css"/>
  </head><body><div id="root"><App {...props}/></div>
    <script type="application/json" id="page" dangerouslySetInnerHTML={{__html:data}}/>
    <script defer src="/client.js"/>
  </body></html>)
  return '<!doctype html>'+markup
}
