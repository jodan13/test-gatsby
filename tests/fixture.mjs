const image = name => ({ url:'https://assets.example.invalid/'+name+'.jpg',width:900,height:600,alt:name })
const tags = content => [{tag:'title',content}]
export const work = {id:'1',title:'Example title',excerpt:'Example excerpt',slug:'example',
  coverImage:image('cover'),gallery:['one','two','three'].map(image),description:'Example body',_seoMetaTags:tags('Example title')}
export const query = async (source, options) => {
  if (source.includes('query Works')) return {allWorks:options.variables.skip ? [] : [work]}
  return {_site:{globalSeo:{siteName:'Local demo'},faviconMetaTags:[]},
    home:{introText:'Example body',copyright:'Local',_seoMetaTags:tags('Local demo')},
    aboutPage:{title:'Example about',subtitle:'Demo',bio:'Example body',photo:image('photo'),_seoMetaTags:tags('Example about')},
    allSocialProfiles:[{url:'/about',profileType:'demo'}]}
}
