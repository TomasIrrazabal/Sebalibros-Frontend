import { Link } from "react-router-dom"
import type { SimpleBookCard } from "../types/bookTypes"

export default function BookCard({ id, title, description, image }: SimpleBookCard) {
    return (
        <Link to={`/catalog/${id}`} className="tarjeta-libro group flex flex-col">
            <div className="overflow-hidden bg-[var(--color-superficie)] flex justify-center p-5">
                {image && (
                    <img
                        src={image}
                        alt={`Portada de ${title}`}
                        loading="lazy"
                        className="w-full h-auto object-cover aspect-[3/4] rounded-lg shadow-md group-hover:scale-[1.03] transition-transform duration-300"
                    />
                )}
            </div>
            <div className="px-6 pb-6 pt-2 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-[#1d1330] leading-snug line-clamp-2">{title}</h3>
                <p className="mt-2 text-sm text-[#1d1330]/65 line-clamp-2 flex-grow">{description}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-(--color-violeta-principal) group-hover:gap-3 transition-all">
                    Ver detalle <i className="fa-solid fa-arrow-right text-xs" />
                </span>
            </div>
        </Link>
    )
}
