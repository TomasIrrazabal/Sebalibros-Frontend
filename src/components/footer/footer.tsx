import { Link } from 'react-router-dom'

export function Footer() {
    return (
        <footer className='bg-[var(--color-violeta-background)] text-white'>
            <div className='contenedor py-12 grid gap-10 md:grid-cols-3'>

                {/* Marca */}
                <div>
                    <div className='flex items-center gap-3'>
                        <img src="/SebaLibros Logotipo.png" alt="Logotipo SebaLibros" className='h-10 w-auto' />
                        <span className='text-xl font-extrabold'>Seba Libros</span>
                    </div>
                    <p className='mt-4 text-sm text-white/70 max-w-xs leading-relaxed'>
                        Libros de veterinaria. Escribime y te ayudo a encontrar el título que buscás.
                    </p>
                </div>

                {/* Navegación */}
                <div>
                    <h3 className='font-bold text-sm uppercase tracking-wider text-white/80 mb-4'>Navegación</h3>
                    <ul className='space-y-2 text-sm'>
                        <li><Link to='/' className='text-white/70 hover:text-[var(--color-acento)] transition-colors'>Inicio</Link></li>
                        <li><Link to='/catalog' className='text-white/70 hover:text-[var(--color-acento)] transition-colors'>Catálogo</Link></li>
                    </ul>
                </div>

                {/* Contacto */}
                <div>
                    <h3 className='font-bold text-sm uppercase tracking-wider text-white/80 mb-4'>Seguinos</h3>
                    <a
                        href='https://www.instagram.com/seba.libros'
                        target='_blank'
                        rel='noreferrer'
                        className='inline-flex items-center gap-3 text-white/80 hover:text-[var(--color-acento)] transition-colors'
                    >
                        <span className='w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-lg'>
                            <i className='fab fa-instagram' />
                        </span>
                        @seba.libros
                    </a>
                </div>
            </div>

            <div className='border-t border-white/10'>
                <div className='contenedor py-5 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-2 text-sm text-white/60'>
                    <p className='text-center'>
                        © {new Date().getFullYear()} Seba Libros — Sebastian Irrazabal. Todos los derechos reservados.
                    </p>
                    <Link
                        to='/login'
                        className='inline-flex items-center gap-1.5 text-white/35 hover:text-white/70 transition-colors'
                        title='Acceso para administradores'
                    >
                        <i className='fa-solid fa-lock text-xs' />
                        Acceso interno
                    </Link>
                </div>
            </div>
        </footer>
    )
}
