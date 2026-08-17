import type {MetadataRoute} from 'next';
export default function sitemap():MetadataRoute.Sitemap{const base=process.env.NEXT_PUBLIC_SITE_URL||'https://s3tekelevate.in';return ['','about','xare','tensor','work','pricing','blog','contact'].map(path=>({url:`${base}/${path}`,lastModified:new Date(),changeFrequency:path==='blog'?'weekly':'monthly',priority:path===''?1:.8}))}
