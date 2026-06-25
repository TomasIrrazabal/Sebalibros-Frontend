import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { logout } from '../../api/SebaLibrosAPI'
import { Role, type User } from '../../types/userTypes';
import { hasAtLeast } from '../../utils/roles';
import { useQueryClient } from '@tanstack/react-query';

type Menu = {
  label: string;
  items?: { label: string; to: string, minRole: Role }[];
  to?: string; // por si también querés que el padre sea clickeable
};

type AdminMenu = Menu & { minRole: Role }



export function NavBar() {

  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef<HTMLDivElement | null>(null)

  const MenusIndex: Menu[] = [
    {
      label: 'Inicio',
      to: '/',
    },
    {
      label: 'Catálogo',
      to: '/catalog',
    }
  ]

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMobileOpen(false)
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEsc)
    }
  }, [])

  const closeMenus = () => { setMobileOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  return (
    <div ref={navRef} className='bg-white/85 backdrop-blur-md border-b border-[var(--color-borde)] shadow-sm'>

      {/* Barra principal */}
      <div className='flex items-center justify-between px-4 md:px-6 py-2 gap-4'>
        <Link to='/' onClick={closeMenus} className='flex items-center gap-2 group'>
          <img
            src="/SebaLibros Logotipo.png" alt="Logotipo SebaLibros"
            className='w-auto h-9 md:h-12 transition-transform duration-300 group-hover:scale-105'
          />
          <span className='text-xl md:text-2xl font-extrabold tracking-tight text-(--color-violeta-principal)'>Seba Libros</span>
        </Link>

        {/* Links escritorio */}
        <ul className='hidden md:flex items-center gap-2'>
          {MenusIndex.map((menu) => (
            <li key={menu.label}>
              <Link
                to={menu.to ?? '/'}
                onClick={closeMenus}
                className='font-semibold text-[#3a2a4d] rounded-full px-4 py-2 transition-colors duration-200 hover:bg-[rgba(110,0,179,0.08)] hover:text-(--color-violeta-principal)'
              >
                {menu.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Botón hamburguesa (mobile) */}
        <button
          type='button'
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileOpen}
          className='md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-(--color-violeta-principal) hover:bg-[rgba(110,0,179,0.08)] transition-colors'
        >
          <i className={`fa-solid ${mobileOpen ? 'fa-xmark' : 'fa-bars'} text-xl`} />
        </button>
      </div>

      {/* Menú desplegable (mobile) */}
      <ul className={`md:hidden flex-col gap-1 px-4 pb-3 border-t border-[var(--color-borde)] ${mobileOpen ? 'flex' : 'hidden'}`}>
        {MenusIndex.map((menu) => (
          <li key={menu.label}>
            <Link
              to={menu.to ?? '/'}
              onClick={closeMenus}
              className='block font-semibold text-[#3a2a4d] rounded-lg px-4 py-3 transition-colors hover:bg-[rgba(110,0,179,0.08)] hover:text-(--color-violeta-principal)'
            >
              {menu.label}
            </Link>
          </li>
        ))}
      </ul>

    </div>
  )
}






export function NavBarAdmin() {
  const [open, setOpen] = useState<string | null>(null)
  const [alignRight, setAlignRight] = useState(false)
  const navRef = useRef<HTMLDivElement | null>(null)
  const dropdownRefs = useRef<Record<string, HTMLUListElement | null>>({})
  const navigate = useNavigate()

  const MenusAdmin: AdminMenu[] = [
    {
      label: 'Libros',
      minRole: Role.editor,
      items: [
        { label: 'Ver Libros', to: '/admin', minRole: Role.editor as const },
        { label: 'Crear Libro', to: '/admin/createbook', minRole: Role.editor as const }
      ]
    },
    {
      label: 'Usuarios',
      items: [
        { label: 'Ver Usuarios', to: '/admin/users', minRole: Role.admin as const },
        { label: 'Crear Usuario', to: '/admin/users/create', minRole: Role.admin as const },
        { label: 'Modificar Cuenta', to: '/updateacount', minRole: Role.editor as const },
        { label: 'Cambiar Contraseña', to: '/updatepassword', minRole: Role.editor as const },
        { label: 'Cerrar Sesion', to: '/admin/logout', minRole: Role.editor as const },
      ],
      minRole: Role.editor
    },
    {
      label: 'API Docs',
      to: '/docs',
      minRole: Role.admin

    },
  ]
  const queryClient = useQueryClient()
  const user: User = queryClient.getQueryData(['user'])!

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpen(null)
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(null)
    }
    function onResize() {
      if (!open) return
      const id = `menu-${open.replace(/\s+/g, '-')}`
      const el = dropdownRefs.current[id]
      if (el) {
        const rect = el.getBoundingClientRect()
        setAlignRight(rect.right > window.innerWidth)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEsc)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEsc)
      window.removeEventListener('resize', onResize)
    }
  }, [open])
  return (
    <header className='sticky top-0 z-10'>
      <div ref={navRef} className='bg-gray-50 md:flex md:justify-between mb-1 md:mb-0 pr-4 md:pr-8 '>

        <Link to='/' className=' flex items-center flex-col p-1 md:flex-row md:gap-2'>
          <img
            src="/SebaLibros Logotipo.png" alt="Logotipo SebaLibros"
            className='max-w-2xs w-auto md:w-auto md:h-12 md:gap'
          />
          <span className='text-4xl font-bold text-(--color-violeta-principal) md:text-xl'>Seba Libros <h2>Administración</h2></span>
        </Link>


        <ul className='flex justify-between flex-col items-center md:flex-row *:mx-0.5'>

          {/* Menús */}
          {MenusAdmin
            .filter(menu => hasAtLeast(user.role, menu.minRole))
            .map((menu) => {
              const isOpen = open === menu.label
              const menuId = `menu-${menu.label.replace(/\s+/g, '-')}`
              return (
                <li key={menu.label} className="relative" role="none">
                  {/* Botón/Link padre */}
                  {menu.items ? (
                    <button
                      type='button'
                      className='text-center font-semibold text-[#3a2a4d] rounded-full px-4 py-2 transition-colors duration-200 hover:bg-[rgba(110,0,179,0.08)] hover:text-(--color-violeta-principal)'
                      aria-haspopup='menu'
                      aria-expanded={isOpen}
                      aria-controls={menuId}
                      onClick={(e) => {
                        const next = isOpen ? null : menu.label
                        setOpen(next)
                        const triggerRect = (e.currentTarget as HTMLElement).getBoundingClientRect()
                        const minWidth = 192 // Tailwind min-w-48
                        setAlignRight(triggerRect.left + minWidth > window.innerWidth)
                      }}
                      onKeyDown={(e) => { if (e.key === 'Escape') setOpen(null) }}
                    >
                      {menu.label}
                    </button>
                  ) : menu.to ? (
                    <Link
                      to={menu.to}
                      className='text-center font-semibold text-[#3a2a4d] rounded-full px-4 py-2 transition-colors duration-200 hover:bg-[rgba(110,0,179,0.08)] hover:text-(--color-violeta-principal)'
                      onClick={() => setOpen(null)}
                    >
                      {menu.label}
                    </Link>
                  ) : (
                    <span className='text-center rounded-sm w-auto min-w-15 md:p-2'>{menu.label}</span>
                  )}

                  {/* Dropdown por click */}
                  {menu.items && (
                    <ul
                      id={menuId}
                      ref={(el) => { dropdownRefs.current[menuId] = el }}
                      role="menu"
                      className={`absolute ${alignRight ? 'right-0' : 'left-0'} mt-1 ${isOpen ? 'block' : 'hidden'} min-w-48 rounded-md border border-slate-200 bg-white text-slate-900 shadow-lg z-50 p-1 space-y-1`}
                    >
                      {menu.items
                        .filter(item => hasAtLeast(user.role, item.minRole))
                        .map((item) => (
                          <li key={item.to} role="none">
                            <Link
                              to={item.to}
                              role="menuitem"
                              className='block w-full whitespace-nowrap rounded-sm px-4 py-2 text-left hover:bg-(--color-violeta-principal) hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-violeta-principal)'
                              tabIndex={0}
                              onClick={async (e) => {
                                if (item.to.endsWith('/logout')) {
                                  e.preventDefault()
                                  try {
                                    await logout()
                                  } finally {
                                    setOpen(null)
                                    navigate('/')
                                  }
                                } else {
                                  setOpen(null)
                                }
                              }}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  )}
                </li>
              )
            })}
        </ul>

      </div>
    </header>
  )
}
