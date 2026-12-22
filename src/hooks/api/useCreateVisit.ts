import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createVisit } from "../../api/stores";
import { collectionQueryKey } from "./useGetCollection";
import { missionsQueryKey } from "./useMissions";

export function useCreateVisit() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createVisit,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: collectionQueryKey });
      void queryClient.invalidateQueries({ queryKey: ["users", "me"] });
      void queryClient.invalidateQueries({ queryKey: missionsQueryKey });
    },
  });
}
