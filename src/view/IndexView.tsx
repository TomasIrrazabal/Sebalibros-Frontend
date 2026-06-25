import { Link } from 'react-router-dom'
import { publicUrl } from '../utils';
import { Status } from '../types/bookTypes';
import BookCard from '../components/BookCard';
import { useBooks } from '../hooks/useBooks';



export default function InicioView() {
    const { data: books = [], isLoading, isError, error } = useBooks();


    if (isLoading) {
        return (
            <div className="flex justify-center items-center p-12 h-64">
                <p className="text-2xl font-semibold text-indigo-600 animate-pulse">Cargando...</p>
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
        <main className='bg-[var(--color-superficie)]'>

            {/* ---------------------------------------------------------------- Hero */}
            <section className='relative min-h-[78vh] flex items-center justify-center overflow-hidden'>
                <div className='absolute inset-0 bg-[url("/hero.png")] bg-cover bg-center bg-no-repeat scale-105' />
                <div className='absolute inset-0 bg-gradient-to-br from-[#2e004b]/90 via-[#4d007c]/80 to-[#6E00B3]/70' />

                <div className='relative z-10 contenedor flex flex-col items-center text-center py-16 md:py-24'>
                    <span className='inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white/15 border border-white/30 text-white text-sm font-semibold backdrop-blur-sm'>
                        <i className='fa-solid fa-book' /> Sebastian Irrazabal
                    </span>
                    <h1 className='font-extrabold tracking-tight text-4xl sm:text-5xl md:text-7xl text-white leading-[1.1] max-w-4xl'>
                        Libros de veterinaria
                    </h1>
                    <p className='mt-5 text-base sm:text-lg md:text-2xl text-white/90 max-w-2xl'>
                        Mirá los libros disponibles. Cualquier duda, escribime.
                    </p>
                    <div className='mt-10 flex flex-col sm:flex-row items-center gap-4'>
                        <a href='#catalog' className='boton_acento'>
                            <i className='fa-solid fa-book-open' /> Ver los libros
                        </a>
                        <a href='https://wa.me/' target='_blank' rel='noreferrer' className='boton_fantasma'>
                            <i className='fa-brands fa-whatsapp text-lg' /> Consultar
                        </a>
                    </div>
                </div>
            </section>

            {/* ---------------------------------------------------- Propuesta de valor */}
            <section className='contenedor -mt-12 relative z-20'>
                <div className='grid md:grid-cols-3 gap-5'>
                    {[
                        { icon: 'fa-book-medical', title: 'Solo veterinaria', text: 'Todos los libros son del área de veterinaria.' },
                        { icon: 'fa-handshake', title: 'Trato directo', text: 'Me escribís y te respondo yo, sin intermediarios.' },
                        { icon: 'fa-comments', title: 'Consultas sin compromiso', text: '¿Dudás con un título? Preguntame y te oriento.' },
                    ].map((f) => (
                        <div key={f.title} className='bg-white rounded-2xl border border-[var(--color-borde)] p-7 shadow-sm hover:shadow-md transition-shadow'>
                            <div className='w-12 h-12 rounded-xl bg-[rgba(110,0,179,0.1)] flex items-center justify-center text-(--color-violeta-principal) text-xl mb-4'>
                                <i className={`fa-solid ${f.icon}`} />
                            </div>
                            <h3 className='font-bold text-lg text-[#1d1330]'>{f.title}</h3>
                            <p className='mt-2 text-sm text-[#1d1330]/65 leading-relaxed'>{f.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ------------------------------------------------------------- Populares */}
            <section id='catalog' className='contenedor py-20'>
                <div className='flex flex-col items-center text-center mb-12'>
                    <span className='badge-especialidad mb-3'>Disponibles</span>
                    <h2 className='titulo-seccion text-2xl sm:text-3xl md:text-5xl'>Algunos de mis libros</h2>
                    <p className='mt-3 text-[#1d1330]/65 text-lg max-w-2xl'>Entrá a cada uno para ver los detalles.</p>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
                    {
                        books
                            .filter((libro) => libro.state === Status.active)
                            .slice(0, 3)
                            .map((libro) => {
                                const bucket = import.meta.env.VITE_SUPABASE_BUCKET ?? 'imagenes-libros'
                                const url = publicUrl(bucket, libro.image as string)
                                return (<BookCard
                                    key={libro.id}
                                    id={libro.id}
                                    title={libro.title}
                                    description={libro.description}
                                    image={url}
                                    state={libro.state}
                                />
                                )
                            })
                    }
                </div>

                <div className='flex justify-center mt-12'>
                    <Link to='/catalog' className='boton_principal'>
                        Ver todos los libros <i className='fa-solid fa-arrow-right' />
                    </Link>
                </div>
            </section>

            {/* --------------------------------------------------------------- Contacto */}
            <section className='contenedor pb-20'>
                <div className='relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#4d007c] to-[#6E00B3] px-8 md:px-16 py-14 text-center shadow-xl'>
                    <h2 className='font-extrabold text-3xl md:text-4xl text-white'>¿Buscas algún libro en particular?</h2>
                    <p className='mt-4 text-white/90 text-lg max-w-2xl mx-auto'>
                        Escribime por WhatsApp o Instagram y lo vemos.
                    </p>
                    <div className='mt-8 flex flex-col sm:flex-row items-center justify-center gap-4'>
                        <a href='https://wa.me/' target='_blank' rel='noreferrer' className='boton_acento'>
                            <i className='fa-brands fa-whatsapp text-lg' /> Escribime por WhatsApp
                        </a>
                        <a href='https://www.instagram.com/seba.libros' target='_blank' rel='noreferrer' className='boton_fantasma'>
                            <i className='fa-brands fa-instagram text-lg' /> @seba.libros
                        </a>
                    </div>
                </div>
            </section>
        </main>
    )
}
