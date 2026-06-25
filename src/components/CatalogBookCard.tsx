import { Link } from 'react-router-dom'

import type { CatalogBookCard } from '../types/bookTypes'
import { toTags, prettyTag } from '../utils'


export default function CatalogBookCard(libro: CatalogBookCard) {

    const tags = toTags(libro.especiality)

    return (
        <Link to={`/catalog/${libro.id}`} key={libro.id} className='tarjeta-libro group flex flex-col'>
            <div className='overflow-hidden bg-[var(--color-superficie)] flex justify-center p-5'>
                <img
                    src={libro.image}
                    alt={libro.title}
                    loading='lazy'
                    className='w-full h-auto object-cover aspect-[3/4] rounded-lg shadow-md group-hover:scale-[1.03] transition-transform duration-300' />
            </div>
            <div className='px-6 pb-6 pt-2 flex flex-col flex-grow'>
                {tags.length > 0 && (
                    <div className='flex flex-wrap gap-1.5 mb-3'>
                        {tags.slice(0, 2).map((t) => (
                            <span key={t} className='badge-especialidad'>{prettyTag(t)}</span>
                        ))}
                    </div>
                )}
                <h3 className='font-bold text-lg text-[#1d1330] leading-snug line-clamp-2'>{libro.title}</h3>
                <h4 className='mt-1 text-sm text-[#1d1330]/60'>{libro.author}</h4>
                <span className='mt-4 inline-flex items-center gap-2 text-sm font-semibold text-(--color-violeta-principal) group-hover:gap-3 transition-all'>
                    Ver detalle <i className='fa-solid fa-arrow-right text-xs' />
                </span>
            </div>
        </Link>
    )
}
