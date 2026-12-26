export const metadata = {
  title: 'Links',
  description: 'Peças que eu uso, loja e redes do Akinn.',
}

const links = [
  {
    title: 'Peças que eu uso',
    detail: 'ESP32, e-paper, impressora 3D e o resto, com link de afiliado',
    href: 'https://shop.akinn.dev/links',
  },
  {
    title: 'Loja',
    detail: 'Peças impressas em 3D sob demanda',
    href: 'https://shop.akinn.dev',
  },
  {
    title: 'YouTube',
    detail: '@akinnrosa',
    href: 'https://www.youtube.com/@akinnrosa',
  },
  {
    title: 'Instagram',
    detail: '@akinn.creative',
    href: 'https://www.instagram.com/akinn.creative',
  },
  {
    title: 'TikTok',
    detail: '@akinn.creative',
    href: 'https://www.tiktok.com/@akinn.creative',
  },
  {
    title: 'GitHub',
    detail: '@akinncar',
    href: 'https://github.com/akinncar',
  },
]

export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">Links</h1>
      <ul className="flex flex-col space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col rounded-lg border border-neutral-200 px-4 py-3 transition-all hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-900"
            >
              <span className="font-medium tracking-tight">{link.title}</span>
              <span className="text-sm text-neutral-600 dark:text-neutral-400">
                {link.detail}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
