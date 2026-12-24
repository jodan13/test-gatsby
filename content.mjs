import { executeQuery } from '@datocms/cda-client'
import MarkdownIt from 'markdown-it'

const pageSize = 100
const tags = 'tag attributes content'
const image = 'url width height alt'
export async function load(query = executeQuery) {
  const token = process.env.DATO_API_TOKEN
  if (!token && query === executeQuery) throw Error('DATO_API_TOKEN is required for the portfolio build')
  const info = await query(`query Portfolio {
    _site { globalSeo { siteName } faviconMetaTags { ${tags} } }
    home { introText copyright _seoMetaTags { ${tags} } }
    aboutPage { title subtitle bio photo { ${image} } _seoMetaTags { ${tags} } }
    allSocialProfiles(first: 100, orderBy: position_ASC) { profileType url }
  }`, {token})
  const works = []
  for (;;) {
    const { allWorks } = await query(`query Works($skip: Int!) {
      allWorks(first: 100, skip: $skip, orderBy: position_ASC) {
        id slug title excerpt description _seoMetaTags { ${tags} }
        coverImage { ${image} } gallery { ${image} }
      }
    }`, { token, variables:{ skip: works.length } })
    works.push(...allWorks)
    if (allWorks.length < pageSize) break
  }
  const slugs = new Set()
  for (const {slug} of works) {
    if (!slug || !/^[\p{Letter}\p{Number}_-]+$/u.test(slug) || slugs.has(slug)) throw Error('Invalid or duplicate work slug')
    slugs.add(slug)
  }
  return { ...info, works }
}

const md = new MarkdownIt({typographer:true})
export const html = value => md.render(value || '')
export function photo(file, width) {
  if (!file || !file.url) throw Error('Missing DatoCMS image')
  const source = w => {
    const url = new URL(file.url)
    if (url.protocol !== 'https:') throw Error('Expected a secure asset URL')
    url.searchParams.set('w', w)
    url.searchParams.set('auto','compress')
    url.searchParams.set('fm','jpg')
    return url.href
  }
  const widths = [...new Set([Math.ceil(width/2), width, width*2].map(w=>Math.min(w,file.width||w)))]
  return {src:source(Math.min(file.width || width,width)), alt:file.alt || '',
    srcSet:widths.map(w=>source(w)+' '+w+'w').join(', '),
    sizes:'(max-width: '+width+'px) 100vw, '+width+'px',
    width:file.width, height:file.height, style:{width:'100%',height:'auto',display:'block'}}
}
