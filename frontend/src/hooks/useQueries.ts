import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Inquiry, Context } from '../backend';

export function useSubmitInquiry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      phone: string;
      email: string;
      travelDates: string;
      message: string;
      context: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitInquiry(
        data.name,
        data.phone,
        data.email,
        data.travelDates,
        data.message,
        data.context
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inquiries'] });
    },
  });
}

export function useGetInquiries(sortBy?: Context | null) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Inquiry[]>({
    queryKey: ['inquiries', sortBy],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getInquiries(sortBy || null);
    },
    enabled: !!actor && !actorFetching,
  });
}
