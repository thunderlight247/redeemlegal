import { createClient } from 'next-sanity'
import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'
import type { PortableTextBlock } from 'sanity'

export { type SanityImageSource } from '@sanity/image-url'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-10-15',
  useCdn: false,
})

const categoryLabels: Record<string, string> = {
  'corporate-law': 'Corporate & Commercial Law',
  litigation: 'Litigation & Dispute Resolution',
  publications: 'Legal Publications & Journals',
  compliance: 'Regulatory Compliance',
  insights: 'General Legal Insights',
}

export function formatCategory(category: string): string {
  return categoryLabels[category] || category || 'Legal Publication'
}

const builder = createImageUrlBuilder(client)

export function urlFor(source: SanityImageSource) {
  return builder.image(source)
}

export interface SanityImageAsset {
  _id: string
  url: string
}

export interface SanityImage {
  asset?: SanityImageAsset
  hotspot?: { x: number; y: number }
  crop?: object
}

export interface Article {
  _id: string
  title: string
  slug: { current: string }
  category: string
  author?: string
  publishedAt: string
  mainImage?: SanityImage
  excerpt?: string
  body?: PortableTextBlock[]
}

export interface ArticleComment {
  _id: string
  name: string
  comment: string
  createdAt: string
}

export async function getArticles(): Promise<Article[]> {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return []
  }
  try {
    return await client.fetch(
      `*[_type == "article"] | order(publishedAt desc){
        _id,
        title,
        slug,
        category,
        author,
        publishedAt,
        mainImage {
          hotspot,
          crop,
          asset-> {
            _id,
            url
          }
        },
        excerpt
      }`
    )
  } catch (err) {
    console.error('Error fetching articles from Sanity:', err)
    return []
  }
}

export async function getFeaturedArticles(limit = 3): Promise<Article[]> {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return []
  }
  try {
    return await client.fetch(
      `*[_type == "article"] | order(publishedAt desc)[0...$limit]{
        _id,
        title,
        slug,
        category,
        author,
        publishedAt,
        mainImage {
          hotspot,
          crop,
          asset-> {
            _id,
            url
          }
        },
        excerpt
      }`,
      { limit }
    )
  } catch (err) {
    console.error('Error fetching featured articles from Sanity:', err)
    return []
  }
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return null
  }
  try {
    return await client.fetch(
      `*[_type == "article" && slug.current == $slug][0]{
        _id,
        title,
        slug,
        category,
        author,
        publishedAt,
        mainImage {
          hotspot,
          crop,
          asset-> {
            _id,
            url
          }
        },
        excerpt,
        body
      }`,
      { slug }
    )
  } catch (err) {
    console.error(`Error fetching article "${slug}" from Sanity:`, err)
    return null
  }
}

export async function getApprovedComments(articleId: string): Promise<ArticleComment[]> {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return []
  }

  try {
    return await client.fetch(
      `*[_type == "comment" && article._ref == $articleId && approved == true]
        | order(createdAt asc){
          _id,
          name,
          comment,
          createdAt
        }`,
      { articleId }
    )
  } catch (err) {
    console.error(`Error fetching approved comments for article "${articleId}" from Sanity:`, err)
    return []
  }
}