export type ProjectId = 'farm-pilot' | 'vedora'

export const projectUrls: Record<ProjectId, string> = {
  'farm-pilot': '/farm-pilot/',
  vedora: '/vedora/',
}
export const contactEmail = 'devkhaleell@gmail.com'
export function projectLink(id: ProjectId, enquire = false) {
  return `${projectUrls[id]}${enquire ? '#enquire' : ''}`
}
