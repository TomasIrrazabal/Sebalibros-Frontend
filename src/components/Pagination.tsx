type Props = {
    page: number
    pageCount: number
    onChange: (page: number) => void
}

// Devuelve los números de página a mostrar, con elipsis cuando son muchas.
// Ej: 1 … 4 5 6 … 20
function getPageItems(page: number, pageCount: number): (number | 'gap')[] {
    if (pageCount <= 7) {
        return Array.from({ length: pageCount }, (_, i) => i + 1)
    }
    const items: (number | 'gap')[] = [1]
    if (page > 3) items.push('gap')
    const start = Math.max(2, page - 1)
    const end = Math.min(pageCount - 1, page + 1)
    for (let i = start; i <= end; i++) items.push(i)
    if (page < pageCount - 2) items.push('gap')
    items.push(pageCount)
    return items
}

export default function Pagination({ page, pageCount, onChange }: Props) {
    if (pageCount <= 1) return null

    const items = getPageItems(page, pageCount)

    const arrowClass =
        'inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--color-borde)] text-[#3a2a4d] transition-colors hover:border-(--color-violeta-principal) hover:text-(--color-violeta-principal) disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-[var(--color-borde)] disabled:hover:text-[#3a2a4d]'

    return (
        <nav className='flex items-center justify-center gap-2 pb-16' aria-label='Paginación'>
            <button
                type='button'
                onClick={() => onChange(page - 1)}
                disabled={page === 1}
                aria-label='Página anterior'
                className={arrowClass}
            >
                <i className='fa-solid fa-chevron-left text-sm' />
            </button>

            {items.map((it, idx) =>
                it === 'gap' ? (
                    <span key={`gap-${idx}`} className='w-10 h-10 inline-flex items-center justify-center text-[#1d1330]/40'>…</span>
                ) : (
                    <button
                        key={it}
                        type='button'
                        onClick={() => onChange(it)}
                        aria-current={it === page ? 'page' : undefined}
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-sm font-semibold transition-colors ${it === page
                            ? 'bg-(--color-violeta-principal) text-white'
                            : 'text-[#3a2a4d] border border-[var(--color-borde)] hover:border-(--color-violeta-principal) hover:text-(--color-violeta-principal)'
                            }`}
                    >
                        {it}
                    </button>
                )
            )}

            <button
                type='button'
                onClick={() => onChange(page + 1)}
                disabled={page === pageCount}
                aria-label='Página siguiente'
                className={arrowClass}
            >
                <i className='fa-solid fa-chevron-right text-sm' />
            </button>
        </nav>
    )
}
