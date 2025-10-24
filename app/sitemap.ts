import { MetadataRoute } from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const path = atob('W2xvY2FsZV0=') // = '[locale]' (without the leading slash)

	await import(`./${path}/page`) // add the leading slash statically.

	return []
}
