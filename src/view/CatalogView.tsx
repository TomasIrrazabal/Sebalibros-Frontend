import { useState, useEffect, useMemo } from 'react'
import CatalogBookCard from '../components/CatalogBookCard';
import Pagination from '../components/Pagination';
import { Status } from '../types/bookTypes';
import { publicUrl, toTags, prettyTag } from '../utils';
import { useBooks } from '../hooks/useBooks';


// Normaliza texto para buscar sin distinguir mayúsculas ni acentos.
const normalize = (s: string) =>
    s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()

const TODAS = 'Todas'
const PAGE_SIZE = 9          // tarjetas por página
const MAX_VISIBLE_FILTERS = 5 // categorías visibles antes de colapsar


export default function CatalogView() {
    const { data: Books = [], isLoading, isError, error } = useBooks();

    const [query, setQuery] = useState('');
    const [especiality, setEspeciality] = useState<string>(TODAS);
    const [showAllFilters, setShowAllFilters] = useState(false);
    const [page, setPage] = useState(1);


    const activeBooks = useMemo(
        () => Books.filter((b) => b.state === Status.active),
        [Books]
    )

    // Especialidades únicas (tags) presentes en el catálogo, para armar los filtros.
    const especialities = useMemo(() => {
        const set = new Set<string>()
        activeBooks.forEach((b) => toTags(b.especiality).forEach((t) => set.add(t)))
        return [TODAS, ...Array.from(set).sort((a, b) => a.localeCompare(b))]
    }, [activeBooks])

    const filteredBooks = useMemo(() => {
        const q = normalize(query)
        return activeBooks.filter((b) => {
            const tags = toTags(b.especiality)
            const matchEspeciality = especiality === TODAS || tags.includes(especiality)
            const matchQuery = !q ||
                normalize(b.title).includes(q) ||
                normalize(b.author ?? '').includes(q) ||
                tags.some((t) => normalize(t).includes(q))
            return matchEspeciality && matchQuery
        })
    }, [activeBooks, query, especiality])

    const hasActiveFilters = query.trim() !== '' || especiality !== TODAS

    // Al cambiar la búsqueda o el filtro, volvemos a la primera página.
    useEffect(() => { setPage(1) }, [query, especiality])

    // Paginación
    const pageCount = Math.max(1, Math.ceil(filteredBooks.length / PAGE_SIZE))
    const safePage = Math.min(page, pageCount)
    const pagedBooks = filteredBooks.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

    const goToPage = (p: number) => {
        setPage(p)
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    // Filtros colapsables: mostramos "Todas" + N categorías; el resto se ocultan.
    const collapsibleFilters = especialities.length - 1 > MAX_VISIBLE_FILTERS
    const visibleFilters = collapsibleFilters && !showAllFilters
        ? especialities.slice(0, MAX_VISIBLE_FILTERS + 1) // +1 por "Todas"
        : especialities
    const hiddenCount = especialities.length - visibleFilters.length


    if (isLoading) {
        return (
            <div className="flex justify-center items-center p-12 h-64">
                <p className="text-2xl font-semibold text-(--color-violeta-principal) animate-pulse">
                    Cargando libros...
                </p>
            </div>
        )
    }
    if (isError) {
        return (
            <div className="p-8">
                <div role="alert" className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4">
                    <p className="font-bold">Error de Carga</p>
                    <p>{error.message}</p>
                </div>
            </div>
        )
    }
    return (
        <>
            <main className='contenedor'>
                <div className='flex flex-col items-center justify-start text-center mt-14 mb-10'>
                    <span className='badge-especialidad mb-3'>Disponibles</span>
                    <h1 className='titulo-seccion text-3xl sm:text-4xl md:text-6xl mb-3'>Mis libros</h1>
                    <p className='text-base sm:text-lg text-[#1d1330]/65 max-w-2xl'>Estos son los títulos de veterinaria que tengo. Mirá cada uno y escribime si te interesa.</p>
                </div>

                {/* ------------------------------------------------- Buscador + filtros */}
                <div className='bg-white border border-[var(--color-borde)] rounded-2xl shadow-sm p-4 md:p-5 mb-8'>
                    {/* Buscador */}
                    <div className='relative'>
                        <i className='fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-[#1d1330]/40' />
                        <input
                            type='text'
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder='Buscar por título o autor...'
                            className='w-full rounded-xl border border-[var(--color-borde)] bg-[var(--color-superficie)] pl-11 pr-10 py-3 text-[#1d1330] placeholder:text-[#1d1330]/40 outline-none transition-colors focus:border-(--color-violeta-principal) focus:bg-white'
                        />
                        {query && (
                            <button
                                type='button'
                                onClick={() => setQuery('')}
                                aria-label='Limpiar búsqueda'
                                className='absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full text-[#1d1330]/50 hover:bg-[rgba(110,0,179,0.08)] hover:text-(--color-violeta-principal) transition-colors'
                            >
                                <i className='fa-solid fa-xmark' />
                            </button>
                        )}
                    </div>

                    {/* Filtros por especialidad */}
                    {especialities.length > 1 && (
                        <div className='flex flex-wrap gap-2 mt-4'>
                            {visibleFilters.map((esp) => {
                                const active = esp === especiality
                                return (
                                    <button
                                        key={esp}
                                        type='button'
                                        onClick={() => setEspeciality(esp)}
                                        className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors ${active
                                            ? 'bg-(--color-violeta-principal) text-white border-transparent'
                                            : 'bg-white text-[#3a2a4d] border-[var(--color-borde)] hover:border-(--color-violeta-principal) hover:text-(--color-violeta-principal)'
                                            }`}
                                    >
                                        {prettyTag(esp)}
                                    </button>
                                )
                            })}

                            {collapsibleFilters && (
                                <button
                                    type='button'
                                    onClick={() => setShowAllFilters((v) => !v)}
                                    aria-expanded={showAllFilters}
                                    className='px-4 py-1.5 rounded-full text-sm font-semibold border border-dashed border-(--color-violeta-principal) text-(--color-violeta-principal) transition-colors hover:bg-[rgba(110,0,179,0.08)]'
                                >
                                    {showAllFilters ? 'Ver menos' : `+${hiddenCount} más`}
                                </button>
                            )}
                        </div>
                    )}
                </div>

                {/* Contador de resultados */}
                <div className='flex items-center justify-between mb-6'>
                    <p className='text-sm text-[#1d1330]/60'>
                        {filteredBooks.length} {filteredBooks.length === 1 ? 'libro' : 'libros'}
                        {especiality !== TODAS && <> en <span className='font-semibold text-[#1d1330]'>{prettyTag(especiality)}</span></>}
                    </p>
                    {hasActiveFilters && (
                        <button
                            type='button'
                            onClick={() => { setQuery(''); setEspeciality(TODAS) }}
                            className='text-sm font-semibold text-(--color-violeta-principal) hover:underline'
                        >
                            Limpiar filtros
                        </button>
                    )}
                </div>

                {/* Resultados */}
                {filteredBooks.length > 0 ? (
                    <>
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12'>
                            {pagedBooks.map((book) => {
                                const bucket = import.meta.env.VITE_SUPABASE_BUCKET ?? 'imagenes-libros'
                                const url = publicUrl(bucket, book.image as string)
                                return (
                                    <CatalogBookCard
                                        key={book.id}
                                        id={book.id}
                                        title={book.title}
                                        author={book.author}
                                        image={url}
                                        resume={book.resume}
                                        especiality={book.especiality}
                                    />
                                )
                            })}
                        </div>

                        <Pagination page={safePage} pageCount={pageCount} onChange={goToPage} />
                    </>
                ) : (
                    <div className='flex flex-col items-center text-center py-20 pb-24'>
                        <div className='w-16 h-16 rounded-full bg-[rgba(110,0,179,0.08)] flex items-center justify-center text-(--color-violeta-principal) text-2xl mb-4'>
                            <i className='fa-solid fa-magnifying-glass' />
                        </div>
                        <h3 className='font-bold text-xl text-[#1d1330]'>No encontré libros con esa búsqueda</h3>
                        <p className='mt-2 text-[#1d1330]/60'>Probá con otro término o quitá los filtros.</p>
                        <button
                            type='button'
                            onClick={() => { setQuery(''); setEspeciality(TODAS) }}
                            className='boton_principal mt-6'
                        >
                            Ver todos los libros
                        </button>
                    </div>
                )}
            </main>
        </>
    )
}