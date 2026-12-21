import { useEffect } from 'react'
import type { LegalBlock, LegalDocument } from '../data/legalDocuments'

function Blocks({ blocks = [] }: { blocks?: LegalBlock[] }) {
  return (
    <div className="space-y-4 text-[15px] leading-7 text-[#3A3A37] break-words">
      {blocks.map((block, index) => (
        block.type === 'paragraph' ? (
          <p key={index} className="whitespace-pre-line">{block.text}</p>
        ) : (
          <ul key={index} className="list-disc space-y-2 pl-6">
            {block.items.map((item, itemIndex) => (
              <li key={itemIndex}>
                {item.label && <strong className="font-semibold text-[#151514]">{item.label}: </strong>}
                {item.text}
              </li>
            ))}
          </ul>
        )
      ))}
    </div>
  )
}

function Contents({ document, id, onSelect }: {
  document: LegalDocument
  id: string
  onSelect?: () => void
}) {
  return (
    <nav aria-labelledby={id}>
      <ol className="space-y-3">
        {document.sections.map(section => (
          <li key={section.id}>
            <a href={`#${section.id}`} onClick={onSelect} className="flex gap-2 text-sm leading-5 text-[#52524E] hover:text-[#151514] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              <span className="shrink-0 font-mono text-[#73736E]">{section.number}.</span>
              <span>{section.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default function LegalPage({ document }: { document: LegalDocument }) {
  useEffect(() => {
    const title = document.title.startsWith('Termos')
      ? 'Termos de Uso | Nexus Comercial'
      : 'Política de Privacidade | Nexus Comercial'
    const description = document.title.startsWith('Termos')
      ? 'Conheça as condições de contratação, utilização e prestação dos serviços da plataforma Nexus Comercial.'
      : 'Conheça as práticas de tratamento, armazenamento e proteção de dados pessoais da plataforma Nexus Comercial.'
    window.document.title = title
    const tags = [
      ['meta[name="description"]', description],
      ['meta[property="og:title"]', title],
      ['meta[property="og:description"]', description],
    ]
    for (const [selector, content] of tags) {
      window.document.querySelector(selector)?.setAttribute('content', content)
    }
    // The supplied documents are explicitly marked as drafts. Avoid encouraging
    // indexing until the source document version is finalized.
    if (/minuta/i.test(document.version)) {
      window.document.querySelector('meta[name="robots"]')?.setAttribute('content', 'noindex, follow')
    }
  }, [document])

  return (
    <main className="bg-[#F9F9F8] min-h-screen">
      <div className="bg-[#151514] text-white border-b border-[#262624] pt-28 sm:pt-36 pb-12 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <a href="/" className="inline-flex items-center gap-2 text-sm text-[#D5D5D0] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
            <span aria-hidden="true">←</span> Voltar à página inicial
          </a>
          <p className="mt-10 text-xs font-mono uppercase tracking-[0.15em] text-[#A3A39E]">{document.brandLabel}</p>
          <h1 className="mt-3 max-w-4xl text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">{document.title}</h1>
          <div className="mt-5 space-y-1 text-sm leading-6 text-[#D5D5D0]">
            <p>{document.version}</p>
            <p>{document.elaboratedAt}</p>
            <p>{document.effectiveDate}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:grid lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-16">
        <aside className="hidden lg:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-4">
            <h2 id="legal-index-desktop" className="mb-5 text-xs font-mono uppercase tracking-[0.15em] text-[#52524E]">Índice</h2>
            <Contents document={document} id="legal-index-desktop" />
          </div>
        </aside>

        <div className="min-w-0 max-w-4xl">
          <details className="lg:hidden mb-8 border border-[#E6E6E3] bg-white rounded-xl p-4">
            <summary id="legal-index-mobile" className="text-sm font-semibold text-[#151514] cursor-pointer">Índice de navegação</summary>
            <div className="mt-5">
              <Contents document={document} id="legal-index-mobile" onSelect={() => {
                const summary = window.document.getElementById('legal-index-mobile')
                summary?.closest('details')?.removeAttribute('open')
              }} />
            </div>
          </details>

          <article aria-label={document.title} className="bg-white border border-[#E6E6E3] rounded-xl px-5 sm:px-10 py-2">
            {document.sections.map(section => (
              <section key={section.id} id={section.id} className="scroll-mt-28 py-8 border-b border-[#E6E6E3] last:border-b-0">
                <h2 className="mb-5 text-xl sm:text-2xl font-semibold leading-tight tracking-tight text-[#151514]">
                  {section.number}. {section.title}
                </h2>
                <Blocks blocks={section.blocks} />
                {section.subsections?.map(subsection => (
                  <div key={subsection.id} id={subsection.id} className="scroll-mt-28 mt-7">
                    <h3 className="mb-3 text-base sm:text-lg font-semibold leading-snug text-[#151514]">{subsection.number}. {subsection.title}</h3>
                    <Blocks blocks={subsection.blocks} />
                  </div>
                ))}
              </section>
            ))}
          </article>
          <a href="/" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#52524E] hover:text-[#151514] hover:underline">
            <span aria-hidden="true">←</span> Voltar à página inicial
          </a>
        </div>
      </div>
    </main>
  )
}
