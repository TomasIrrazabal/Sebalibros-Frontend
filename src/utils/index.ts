// supabase.ts
import { createClient } from '@supabase/supabase-js'
import { Status } from '../types/bookTypes';

export const supabase = createClient(
    import.meta.env.VITE_SUPABASE_URL!,
    import.meta.env.VITE_SUPABASE_ANON_KEY!
)

export function publicUrl(bucket: string, path: string) {
    const base = import.meta.env.VITE_SUPABASE_URL
    const cleanPath = path.replace(/^\/+/, '');
    // En la BD se guarda solo el nombre del archivo; los objetos viven bajo la carpeta "libros/"
    // dentro del bucket (el backend antepone ese prefijo al subir y al borrar).
    const objectPath = cleanPath.startsWith('libros/') ? cleanPath : `libros/${cleanPath}`;
    return `${base}/storage/v1/object/public/${bucket}/${objectPath}`
}


export const isActiveBook = (estado: Status): boolean => {
    return estado === Status.active;
};


// La columna "especiality" es jsonb: en runtime llega como string[] (aunque el
// tipo diga string). Esto la normaliza a un arreglo de tags, tolerando también
// que venga como string JSON o como texto suelto.
export function toTags(value: unknown): string[] {
    if (Array.isArray(value)) {
        return value.filter((v): v is string => typeof v === 'string').map((v) => v.trim()).filter(Boolean)
    }
    if (typeof value === 'string') {
        const s = value.trim()
        if (!s) return []
        if (s.startsWith('[')) {
            try {
                const parsed = JSON.parse(s)
                if (Array.isArray(parsed)) return toTags(parsed)
            } catch { /* no era JSON válido, lo tratamos como texto suelto */ }
        }
        return [s]
    }
    return []
}

// Capitaliza la primera letra para mostrar (ej. "cirugia veterinaria" -> "Cirugia veterinaria").
export const prettyTag = (tag: string): string =>
    tag.charAt(0).toUpperCase() + tag.slice(1);


export function getDifferences<T extends object>(original: T, updated: T): Partial<T> {
    const diff: Partial<T> = {};
    (Object.keys(updated) as (keyof T)[]).forEach((key) => {
        if (updated[key] !== original[key]) {
            diff[key] = updated[key];
        }
    });
    return diff;
}