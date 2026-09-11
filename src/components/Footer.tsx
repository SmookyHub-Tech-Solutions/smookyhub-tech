import { CAC_NUMBER } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="font-display font-semibold text-text">
            SmookyHub Tech Solutions<span className="text-amber">.</span>
          </div>
          <div className="annotation text-[10px] text-faint mt-1">
            CAC No. {CAC_NUMBER} · Nigeria
          </div>
        </div>

        <p className="annotation text-[10px] text-faint">
          © {new Date().getFullYear()} Smookyhub Tech Solutions. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
