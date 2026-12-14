import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowLeft, Calendar, ShieldCheck, User } from 'lucide-react'
import { PortableText, PortableTextComponents } from '@portabletext/react'
import PageHero from '@/components/PageHero'
import WhatsAppButton from '@/components/WhatsAppButton'
import PhoneLink from '@/components/PhoneLink'
import CommentForm from '@/components/CommentForm'
import { formatCategory, getApprovedComments, getArticleBySlug, getArticles, urlFor, type SanityImageSource } from '@/lib/sanity'
import { site } from '@/lib/site'

export const revalidate = 60

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) return { title: 'Article Not Found' }

  const ogImageUrl = article.mainImage?.asset
    ? urlFor(article.mainImage as SanityImageSource).width(1200).height(630).fit('crop').auto('format').url()
    : '/images/redeem-logo.png'

  return {
    title: article.title,
    alternates: { canonical: `/blog/${slug}` },
    description:
      article.excerpt ||
      `${article.title} - Authoritative legal commentary and documentation guide from Redeem Publication and Legal Consult in Ashaiman, Ghana.`,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      publishedTime: article.publishedAt,
      authors: article.author ? [article.author] : ['Redeem Legal Editorial Team'],
      images: [ogImageUrl],
    },
  }
}

const portableTextComponents: PortableTextComponents = {
  block: {
    h1: ({ children }) => (
      <h1 className="font-display text-3xl md:text-4xl font-semibold text-ink mt-10 mb-5 pb-2 border-b border-line leading-tight">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink mt-10 mb-4 pb-2 border-b border-line leading-snug">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-display text-xl md:text-2xl font-semibold text-ink mt-8 mb-3 leading-snug">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="font-display text-lg font-semibold text-ink mt-6 mb-2 leading-snug">
        {children}
      </h4>
    ),
    normal: ({ children, value }) => {
      const text = value?.children
        ?.map((child) => ('text' in child && typeof child.text === 'string' ? child.text : ''))
        .join('')
        .trim()
      if (!text) {
        return <div className="h-4" aria-hidden="true" />
      }
      return (
        <p className="text-ink/90 text-base md:text-[1.0625rem] leading-[1.8] mb-5 font-normal whitespace-pre-line">
          {children}
        </p>
      )
    },
    blockquote: ({ children }) => (
      <blockquote className="my-8 border-l-4 border-gold bg-sand/50 py-4 px-6 italic text-ink/90 rounded-r-lg font-display text-xl leading-relaxed">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children, value }) => (
      <ul
        className={`list-disc pl-6 mb-6 space-y-2.5 text-ink/90 text-base md:text-[1.0625rem] leading-relaxed ${
          value?.level && value.level > 1 ? 'mt-2 mb-2' : ''
        }`}
      >
        {children}
      </ul>
    ),
    number: ({ children, value }) => (
      <ol
        className={`list-decimal pl-6 mb-6 space-y-2.5 text-ink/90 text-base md:text-[1.0625rem] leading-relaxed ${
          value?.level && value.level > 1 ? 'mt-2 mb-2' : ''
        }`}
      >
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li className="pl-1 marker:text-gold-deep">{children}</li>,
    number: ({ children }) => <li className="pl-1 marker:font-semibold marker:text-gold-deep">{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    underline: ({ children }) => <span className="underline underline-offset-4 decoration-gold/70">{children}</span>,
    'strike-through': ({ children }) => <s className="line-through text-muted">{children}</s>,
    code: ({ children }) => (
      <code className="rounded bg-sand px-1.5 py-0.5 font-mono text-[0.9em] text-ink border border-line">
        {children}
      </code>
    ),
    link: ({ children, value }) => {
      const href = value?.href || ''
      const isExternal = href.startsWith('http://') || href.startsWith('https://')
      if (isExternal) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-gold-deep underline decoration-gold underline-offset-4 transition-colors hover:text-ink"
          >
            {children}
          </a>
        )
      }
      return (
        <Link
          href={href || '#'}
          className="font-medium text-gold-deep underline decoration-gold underline-offset-4 transition-colors hover:text-ink"
        >
          {children}
        </Link>
      )
    },
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null
      const imgUrl = urlFor(value).width(1200).auto('format').url()
      return (
        <figure className="my-8 overflow-hidden rounded-xl border border-line bg-sand/30">
          <Image
            src={imgUrl}
            alt={value.alt || 'Publication illustration'}
            width={1200}
            height={675}
            className="w-full h-auto object-cover"
          />
          {value.caption && (
            <figcaption className="border-t border-line bg-ivory/70 px-4 py-3 text-center text-xs text-muted">
              {value.caption}
            </figcaption>
          )}
        </figure>
      )
    },
  },
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)

  if (!article) {
    notFound()
  }

  const comments = await getApprovedComments(article._id)
  const moreArticles = (await getArticles())
    .filter((a) => a._id !== article._id && a.slug?.current)
    .slice(0, 3)
  const heroImageUrl = article.mainImage?.asset
    ? urlFor(article.mainImage as SanityImageSource).width(1400).auto('format').url()
    : null
  const heroObjectPosition = article.mainImage?.hotspot
    ? `${Math.round(article.mainImage.hotspot.x * 100)}% ${Math.round(article.mainImage.hotspot.y * 100)}%`
    : undefined

  return (
    <div className="bg-sand/20 min-h-screen">
      <PageHero
        eyebrow={formatCategory(article.category)}
        title={article.title}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/80">
          {article.author && (
            <span className="inline-flex items-center gap-2">
              <User className="h-4 w-4 text-gold" aria-hidden="true" />
              {article.author}
            </span>
          )}
          <span className="inline-flex items-center gap-2">
            <Calendar className="h-4 w-4 text-gold" aria-hidden="true" />
            {new Date(article.publishedAt).toLocaleDateString('en-GB', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </span>
        </div>
      </PageHero>

      <div className="wrap py-12 md:py-16">
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gold-deep hover:text-ink transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Publications & Articles
          </Link>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Main Article Content */}
          <div className="space-y-10 lg:col-span-8">
            <article className="rounded-2xl border border-line bg-white p-6 sm:p-10 shadow-sm">
              {heroImageUrl && (
                <div className="relative mb-8 h-72 w-full overflow-hidden rounded-xl border border-line shadow-sm md:h-96">
                  <Image
                    alt={article.title}
                    className="object-cover"
                    style={heroObjectPosition ? { objectPosition: heroObjectPosition } : undefined}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    src={heroImageUrl}
                  />
                </div>
              )}

              {article.excerpt && (
                <div className="mb-8 border-b border-line pb-6">
                  <p className="text-lg font-medium leading-relaxed text-ink/85 italic">
                    {article.excerpt}
                  </p>
                </div>
              )}

              <div className="article-body">
                {article.body ? (
                  <PortableText value={article.body} components={portableTextComponents} />
                ) : (
                  <p className="text-muted italic">This publication does not contain body content yet.</p>
                )}
              </div>
            </article>

            {moreArticles.length > 0 && (
              <section
                aria-labelledby="more-articles-heading"
                className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-10"
              >
                <p className="eyebrow">Keep reading</p>
                <h2 id="more-articles-heading" className="mt-2 font-display text-3xl font-semibold text-ink">
                  More Articles
                </h2>
                <ul className="mt-5 divide-y divide-line">
                  {moreArticles.map((a) => (
                    <li key={a._id} className="py-4">
                      <Link
                        href={`/blog/${a.slug.current}`}
                        className="font-display text-xl font-semibold text-ink transition-colors hover:text-gold-deep"
                      >
                        {a.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section
              aria-labelledby="discussion-heading"
              className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-10"
            >
              <div className="border-b border-line pb-5">
                <p className="eyebrow">Join the conversation</p>
                <h2 id="discussion-heading" className="mt-2 font-display text-3xl font-semibold text-ink">
                  Discussion
                </h2>
              </div>

              <div className="divide-y divide-line">
                {comments.length > 0 ? (
                  comments.map((comment) => (
                    <article key={comment._id} className="py-6 first:pt-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-semibold text-ink">{comment.name}</h3>
                        <time className="text-xs text-muted" dateTime={comment.createdAt}>
                          {new Date(comment.createdAt).toLocaleDateString('en-GB', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </time>
                      </div>
                      <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                        {comment.comment}
                      </p>
                    </article>
                  ))
                ) : (
                  <p className="py-6 text-sm text-muted">
                    There are no approved comments yet. Start the discussion.
                  </p>
                )}
              </div>

              <div className="mt-2 border-t border-line pt-7">
                <h3 className="font-display text-2xl font-semibold text-ink">Leave a comment</h3>
                <CommentForm articleId={article._id} />
              </div>
            </section>
          </div>

          {/* Legal Consultation Sidebar Callout */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-2xl border border-line bg-white p-6 sm:p-8 shadow-sm">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-sand text-gold-deep">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-semibold text-ink">
                  Need Help with This Document?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Redeem assists clients across Ghana and internationally with documentation,
                  affidavits, statutory declarations and other Commissioner for Oaths services.
                </p>

                <div className="mt-6 space-y-3">
                  <WhatsAppButton variant="dark" placement="blog_article_sidebar" className="w-full justify-center !text-sm">
                    Consult on WhatsApp
                  </WhatsAppButton>
                  <PhoneLink
                    placement="blog_article_sidebar"
                    iconClassName="h-4 w-4 text-gold-deep"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-line py-2.5 text-sm font-semibold text-ink transition-colors hover:border-gold hover:text-gold-deep"
                  >
                    Call {site.phoneDisplay}
                  </PhoneLink>
                </div>

                <div className="mt-6 border-t border-line pt-4 text-xs text-muted">
                  <p>
                    <strong>Location:</strong> {site.addressShort}
                  </p>
                  <p className="mt-1">
                    <strong>Hours:</strong> {site.hours}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-gold/30 bg-ink p-6 text-white shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold-light">
                  Book Publications
                </p>
                <h4 className="font-display text-lg font-semibold text-white mt-1">
                  Redeem Publishing House
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-white/75">
                  Looking for educational, legal, or religious publications? Explore our printed
                  handbooks and authored volumes.
                </p>
                <Link
                  href="/services/book-writing-and-publishing"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-light hover:underline"
                >
                  View Publications & Handbooks →
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}