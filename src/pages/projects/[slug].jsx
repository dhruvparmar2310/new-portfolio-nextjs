import Head from 'next/head'
import { PROJECTS, SITE } from '@/shared/data/work-data'
import { PROJECT_DETAILS } from '@/shared/data/project-details'
import SiteLayout from '@/shared/layouts/SiteLayout'
import ProjectDetails from '@/shared/components/WorkShowcase/ProjectDetails'

// Domain comes from SITE in work-data.js
const SITE_URL = SITE.url
const PERSON_ID = `${SITE_URL}/#person`

const absolute = (path = '') => (path.startsWith('http') ? path : `${SITE_URL}${path}`)

// Escape "<" so the JSON can never close the <script> tag early
const toJson = (data) => JSON.stringify(data).replace(/</g, '\\u003c')

export default function ProjectPage ({ project, details, slug, next }) {
    const url = `${SITE_URL}/projects/${slug}`
    const title = details.seoTitle || `${project.title}: ${project.category} Case Study | ${SITE.name}`
    const description = details.metaDescription || details.subtitle || project.description
    const image = absolute(details.gallery?.[0]?.src || project.img)
    const imageAlt = details.gallery?.[0]?.alt || `${project.title} website preview`
    const stack = details.stack || project.tags || []

    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebPage',
                '@id': `${url}#webpage`,
                url,
                name: title,
                description,
                inLanguage: 'en',
                isPartOf: { '@id': `${SITE_URL}/#website` },
                breadcrumb: { '@id': `${url}#breadcrumb` },
                primaryImageOfPage: { '@type': 'ImageObject', url: image },
                mainEntity: { '@id': `${url}#project` }
            },
            {
                '@type': 'CreativeWork',
                '@id': `${url}#project`,
                name: project.title,
                description: details.overview || description,
                url: details.liveUrl || project.link || url,
                image,
                genre: project.category,
                keywords: stack.join(', '),
                inLanguage: 'en',
                creator: { '@id': PERSON_ID }
            },
            {
                '@type': 'BreadcrumbList',
                '@id': `${url}#breadcrumb`,
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                    { '@type': 'ListItem', position: 2, name: 'Selected work', item: `${SITE_URL}/my-works` },
                    { '@type': 'ListItem', position: 3, name: project.title, item: url }
                ]
            },
            {
                // Same @id as the home page, so search engines see one connected person
                '@type': 'Person',
                '@id': PERSON_ID,
                name: 'Dhruv Parmar',
                url: SITE_URL
            }
        ]
    }

    return (
        <>
            <Head>
                <title>{title}</title>
                <meta name='description' content={description} key='description' />
                <link rel='canonical' href={url} key='canonical' />
                <meta name='viewport' content='width=device-width, initial-scale=1' key='viewport' />
                <meta name='author' content='Dhruv Parmar' key='author' />
                <meta name='robots' content='index, follow, max-image-preview:large, max-snippet:-1' key='robots' />

                <meta property='og:type' content='article' key='og:type' />
                <meta property='og:site_name' content='Dhruv Parmar' key='og:site_name' />
                <meta property='og:locale' content='en_IN' key='og:locale' />
                <meta property='og:title' content={title} key='og:title' />
                <meta property='og:description' content={description} key='og:description' />
                <meta property='og:url' content={url} key='og:url' />
                <meta property='og:image' content={image} key='og:image' />
                <meta property='og:image:alt' content={imageAlt} key='og:image:alt' />
                <meta property='article:author' content='Dhruv Parmar' key='article:author' />

                <meta name='twitter:card' content='summary_large_image' key='twitter:card' />
                <meta name='twitter:title' content={title} key='twitter:title' />
                <meta name='twitter:description' content={description} key='twitter:description' />
                <meta name='twitter:image' content={image} key='twitter:image' />

                <script type='application/ld+json' key='ld-json' dangerouslySetInnerHTML={{ __html: toJson(jsonLd) }} />
            </Head>

            <SiteLayout>
                {/* key remounts the page when you move between projects, so every animation restarts cleanly */}
                <ProjectDetails key={slug} project={project} details={details} next={next} />
            </SiteLayout>
        </>
    )
}

export async function getStaticPaths () {
    return {
        paths: PROJECTS.map((project) => ({ params: { slug: project.slug } })),
        fallback: false
    }
}

export async function getStaticProps ({ params }) {
    const index = PROJECTS.findIndex((item) => item.slug === params.slug)

    if (index === -1) {
        return { notFound: true }
    }

    const project = PROJECTS[index]
    const following = PROJECTS[(index + 1) % PROJECTS.length]

    return {
        props: {
            project,
            details: PROJECT_DETAILS[params.slug] || {},
            slug: params.slug,
            next:
                following && following.slug !== project.slug
                    ? { slug: following.slug, title: following.title, category: following.category, img: following.img }
                    : null
        }
    }
}