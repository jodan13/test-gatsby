import React from 'react'
import Layout from './components/layout'
import Home from './pages/index'
import About from './pages/about'
import Work from './templates/work'
import Missing from './pages/404'

export default function App({ page, layout, data }) {
  if (page === '404') return <Missing />
  const Body = {home: Home, about: About, work: Work}[page]
  return <Layout {...layout}><Body data={data} /></Layout>
}
