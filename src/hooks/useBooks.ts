import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
    getCatalog,
    getBookById,
    createBook,
    updateBook,
    deleteBook,
} from '../services/bookServices';

// Claves de caché centralizadas para evitar typos y mantener la invalidación consistente
export const booksKeys = {
    all: ['books'] as const,
    detail: (id: string) => ['book', id] as const,
};

// Lista de libros (catálogo). Compartida entre Index, Catálogo y la tabla de admin.
export function useBooks() {
    return useQuery({
        queryKey: booksKeys.all,
        queryFn: getCatalog,
        select: (data) => data.books,
    });
}

// Detalle de un libro por id.
export function useBook(id?: string) {
    return useQuery({
        queryKey: booksKeys.detail(id ?? ''),
        queryFn: () => getBookById(id!),
        enabled: !!id,
    });
}

export function useCreateBook() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createBook,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: booksKeys.all });
        },
    });
}

export function useUpdateBook() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: updateBook,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: booksKeys.all });
        },
    });
}

export function useDeleteBook() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteBook,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: booksKeys.all });
        },
    });
}
