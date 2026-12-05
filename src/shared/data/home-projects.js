/*
 * Home page "Selected work" list.
 *
 * This file holds NO project content of its own. It only picks which projects appear on
 * the home page and in what order, then reads everything else from the two files that
 * already own the data:
 *   work-data.js        -> PROJECTS (title, image, category, live link, tags)
 *   project-details.js  -> PROJECT_DETAILS (subtitle, stack, image alt text)
 *
 * To feature a different project, just change the slugs below.
 */
import { PROJECTS, SITE } from './work-data'
import { PROJECT_DETAILS } from './project-details'

export const SITE_URL = SITE.url

// Adjust these if your routes are named differently
export const ROUTES = {
  work: '/my-works',
  about: '/about-me',
  contact: '/contact'
}

// Order here = order on the home page. Best 3 or 4 work well.
const FEATURED_SLUGS = ['grid-master-live', 'physiozine', 'bhagavad-gita-as-it-is']

// hue (0-360): colour of the gradient shown while an image loads. Optional per slug.
const HUES = {
  'grid-master-live': 255,
  physiozine: 270,
  'bhagavad-gita-as-it-is': 285
}

export const FEATURED_PROJECTS = FEATURED_SLUGS
  .map((slug) => {
    const project = PROJECTS.find((item) => item.slug === slug)
    if (!project) return null
    const details = PROJECT_DETAILS[slug] || {}

    return {
      slug,
      title: project.title,
      category: project.category,
      summary: details.subtitle || project.description,
      stack: details.stack || project.tags || [],
      image: project.img,
      imageAlt: details.gallery?.[0]?.alt || `${project.title} website preview`,
      href: `/projects/${slug}`,
      live: project.link,
      hue: HUES[slug] ?? 265
    }
  })
  .filter(Boolean)