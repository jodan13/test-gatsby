import test from 'node:test'
import assert from 'node:assert/strict'
import {work,query} from './fixture.mjs'
import {load,photo,html} from '../content.mjs'
test('pagination with 101 works',async()=>{
  const result=await load(async(q,o)=>q.includes('query Works')?
    {allWorks:Array.from({length:o.variables.skip?1:100},(_,i)=>({slug:'work-'+(i+o.variables.skip)}))}:query(q,o))
  assert.equal(result.works[100].slug,'work-100')
})
test('reject duplicate and invalid paths',async()=>{
  for(const slug of ['../other',work.slug])await assert.rejects(load(async(q,o)=>q.includes('query Works')?{allWorks:[work,{slug}]}:query(q,o)),/slug/)
})
test('image variants and Markdown',()=>{
  assert.match(photo(work.coverImage,450).srcSet,/900w/)
  assert.match(html('**body**'),/<strong>body<\/strong>/)
})
