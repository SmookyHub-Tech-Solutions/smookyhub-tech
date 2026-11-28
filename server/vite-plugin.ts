import {readFile} from 'node:fs/promises'
import {resolve} from 'node:path'
import type { Plugin, ViteDevServer, PreviewServer } from 'vite'

function productPages(server: ViteDevServer | PreviewServer, directory: string) {
  server.middlewares.use(async (req,res,next) => {
    const url=new URL(req.url||'/', 'http://localhost')
    const match=/^\/(farm-pilot|vedora)(?:\/(?:index\.html)?)?$/.exec(url.pathname)
    if(!match)return next()
    if(!url.pathname.endsWith('/')&&!url.pathname.endsWith('.html')) {
      res.writeHead(308,{Location:`/${match[1]}/${url.search}`})
      res.end()
      return
    }
    try {
      const html=await readFile(resolve(directory,match[1],'index.html'))
      res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache'})
      res.end(html)
    } catch(error) {next(error)}
  })
}

export function enquiryApi(env: Record<string, string>): Plugin {
  return {
    name: 'smooky-enquiry-api',
    async configureServer(server) {
      productPages(server,server.config.publicDir)
      // @ts-expect-error Shared JavaScript server module, also used by Vercel.
      const { createNodeHandler } = await import('./api.mjs')
      const handler = createNodeHandler({ env })
      server.middlewares.use('/api', (req, res) => {
        // Connect strips the mount prefix; API routing expects the full path.
        req.url = `/api${req.url}`
        void handler(req, res)
      })
    },
    async configurePreviewServer(server) {
      productPages(server,resolve(server.config.root,server.config.build.outDir))
      // @ts-expect-error Shared JavaScript server module, also used by Vercel.
      const { createNodeHandler } = await import('./api.mjs')
      const handler = createNodeHandler({ env })
      server.middlewares.use('/api', (req, res) => {
        req.url = `/api${req.url}`
        void handler(req, res)
      })
    },
  }
}
