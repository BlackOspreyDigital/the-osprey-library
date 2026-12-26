import {getCollection} from 'astro:content';

export async function published(){
  const posts = await getCollection('journal', post => !post.data.draft);
  const references = new Set<string>();
  for(const {data:{reference}} of posts){
    if(!reference) continue;
    if(references.has(reference)) throw new Error('Duplicate library reference ' + reference);
    references.add(reference);
  }
  return posts.sort((a,b)=>b.data.date.getTime()-a.data.date.getTime());
}
