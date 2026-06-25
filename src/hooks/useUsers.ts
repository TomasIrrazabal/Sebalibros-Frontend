import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getAllUsers, deleteAdminUser } from '../api/SebaLibrosAPI';

export const usersKeys = {
    all: ['users'] as const,
};

// Lista de usuarios (req. rol admin).
export function useUsers() {
    return useQuery({
        queryKey: usersKeys.all,
        queryFn: getAllUsers,
        select: (data) => data.users,
    });
}

export function useDeleteUser() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteAdminUser,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: usersKeys.all });
        },
    });
}
