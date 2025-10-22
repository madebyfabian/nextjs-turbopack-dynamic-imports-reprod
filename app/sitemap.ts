import { MetadataRoute } from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const path = atob('L1tsb2NhbGVd') // = '/[locale]'

	await import(`.${path}/page`)

	return []
}
