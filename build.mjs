import { build } from 'esbuild'
import { cp } from 'node:fs/promises'
import * as sass from 'sass'
import { out, write, render, run } from './common.mjs'
import { load, photo, html } from './content.mjs'

await run(async () => {
  const fixture = process.argv.includes('--fixture')
  if (!fixture && process.loadEnvFile && !process.env.DATO_API_TOKEN) {
    try { process.loadEnvFile() } catch (error) { if (error.code !== 'ENOENT') throw error }
  }
  const { _site, home, aboutPage, allSocialProfiles, works } =
    await load(fixture ? (await import('./tests/fixture.mjs')).query : undefined)
  const { documentFor } = await render('src/document.js')
  const layout = {site:{globalSeo:_site.globalSeo},home:{intro:html(home.introText),copyright:home.copyright},profiles:allSocialProfiles}
  const page = (route, name, data, record) => write(route+'index.html',
    documentFor({page:name, layout, data}, [..._site.faviconMetaTags,...record._seoMetaTags],
      record.title || _site.globalSeo.siteName))
  await page('', 'home', {works:works.map(({id,title,slug,excerpt,coverImage}) =>
    ({id,title,slug,excerpt,image:photo(coverImage,450)}))}, home)
  await page('about/', 'about', {about:{title:aboutPage.title,subtitle:aboutPage.subtitle,
    photo:photo(aboutPage.photo,600),bio:html(aboutPage.bio)}}, aboutPage)
  for (const work of works) await page('works/'+work.slug+'/', 'work', {work:{
    title:work.title,excerpt:work.excerpt,description:html(work.description),
    image:photo(work.coverImage,600),gallery:work.gallery.map(image=>photo(image,200))
  }}, work)
  const missing = documentFor({page:'404'}, [], 'Not Found')
  await write('404.html',missing)
  await write('404/index.html',missing)
  const css = sass.compile('src/styles/index.sass',{style:'compressed'}).css
  await cp('node_modules/slick-carousel/slick',out+'/slick',{recursive:true,filter:p=>!p.endsWith('.js')})
  await write('style.css',css.replaceAll('~slick-carousel/slick/','/slick/').replaceAll('../../node_modules/slick-carousel/slick/','/slick/'))
  await build({entryPoints:['src/client.js'],bundle:true,loader:{'.js':'jsx'},minify:true,outfile:out+'/client.js'})
})
