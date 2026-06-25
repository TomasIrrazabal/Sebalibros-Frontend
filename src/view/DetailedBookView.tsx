import { Link, useParams } from 'react-router-dom'
import { publicUrl, toTags, prettyTag } from '../utils';
import { useBook } from '../hooks/useBooks';

export default function DetailedBookView() {
    const { id } = useParams();
    const BUCKET = import.meta.env.VITE_SUPABASE_BUCKET ?? 'imagenes-libros'

    const { data: book, isLoading, isError, error } = useBook(id);

    const url = book?.image ? publicUrl(BUCKET, book.image) : ''


    if (isLoading) {
        return (
            <div className="flex justify-center items-center p-12 h-64">
                <p className="text-2xl font-semibold text-(--color-violeta-principal) animate-pulse">Cargando...</p>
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

    const tags = toTags(book?.especiality)
    const description = book?.resume || book?.description

    // Ficha técnica: solo mostramos los datos que existen.
    const specs = [
        { icon: 'fa-ruler-combined', label: 'Formato', value: book?.format },
        { icon: 'fa-file-lines', label: 'Páginas', value: book?.pages ? `${book.pages} páginas` : '' },
        { icon: 'fa-book-bookmark', label: 'Encuadernación', value: book?.bookBinding },
        { icon: 'fa-barcode', label: 'ISBN', value: book?.isbn },
    ].filter((s) => s.value)

    const consultaMsg = encodeURIComponent(`Hola Sebastian, me interesa el libro "${book?.title}". ¿Está disponible?`)

    return (
        <div className='contenedor pb-16'>

            {/* Breadcrumb */}
            <nav className='mt-8 mb-2 text-sm' aria-label='Migas de pan'>
                <Link className='text-[#1d1330]/60 hover:text-(--color-violeta-principal) hover:underline' to='/catalog'>Catálogo</Link>
                <span className='mx-2 text-[#1d1330]/30'>/</span>
                <span className='text-[#1d1330] font-medium'>{book?.title}</span>
            </nav>

            <div className='grid md:grid-cols-2 gap-8 lg:gap-12 mt-6'>

                {/* Portada */}
                <div className='md:sticky md:top-24 self-start'>
                    <div className='bg-white border border-[var(--color-borde)] rounded-2xl shadow-sm p-5 sm:p-8 flex justify-center'>
                        {url && (
                            <img
                                src={url}
                                alt={`Portada de ${book?.title}`}
                                className='w-full max-w-xs h-auto object-contain rounded-lg shadow-lg'
                            />
                        )}
                    </div>
                </div>

                {/* Información */}
                <div>
                    {tags.length > 0 && (
                        <div className='flex flex-wrap gap-2 mb-4'>
                            {tags.map((t) => (
                                <span key={t} className='badge-especialidad'>{prettyTag(t)}</span>
                            ))}
                        </div>
                    )}

                    <h1 className='font-extrabold tracking-tight text-3xl sm:text-4xl text-[#1d1330] leading-tight'>{book?.title}</h1>

                    {book?.author && (
                        <p className='mt-3 text-[#1d1330]/70'>
                            <span className='text-[#1d1330]/45 text-sm'>Autores: </span>{book.author}
                        </p>
                    )}

                    {description && (
                        <p className='mt-6 text-[#1d1330]/75 leading-relaxed'>{description}</p>
                    )}

                    {/* Ficha técnica */}
                    {specs.length > 0 && (
                        <div className='mt-8 bg-white border border-[var(--color-borde)] rounded-2xl p-5 sm:p-6'>
                            <h2 className='font-bold text-[#1d1330] mb-4'>Ficha técnica</h2>
                            <dl className='grid sm:grid-cols-2 gap-x-6 gap-y-4'>
                                {specs.map((s) => (
                                    <div key={s.label} className='flex items-start gap-3'>
                                        <span className='mt-0.5 w-9 h-9 shrink-0 rounded-lg bg-[rgba(110,0,179,0.08)] flex items-center justify-center text-(--color-violeta-principal)'>
                                            <i className={`fa-solid ${s.icon}`} />
                                        </span>
                                        <div>
                                            <dt className='text-xs uppercase tracking-wide text-[#1d1330]/45'>{s.label}</dt>
                                            <dd className='text-[#1d1330] font-medium'>{s.value}</dd>
                                        </div>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    )}

                    {/* CTA */}
                    <div className='mt-8 flex flex-col sm:flex-row gap-3'>
                        <a
                            href={`https://wa.me/?text=${consultaMsg}`}
                            target='_blank'
                            rel='noreferrer'
                            className='boton_acento justify-center'
                        >
                            <i className='fa-brands fa-whatsapp text-lg' /> Consultar por este libro
                        </a>
                        <Link to='/catalog' className='inline-flex items-center justify-center gap-2 font-semibold text-(--color-violeta-principal) border border-[var(--color-borde)] rounded-full px-6 py-3 transition-colors hover:bg-[rgba(110,0,179,0.08)]'>
                            <i className='fa-solid fa-arrow-left' /> Volver al catálogo
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
