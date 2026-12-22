import { useMutation, useQueryClient } from "@tanstack/react-query";
import { checkCollection, type Collectibles } from "../../api/collectibles";
import { dashboardQueryKey } from "./useDashboard";

export function useCheckCollection() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: checkCollection,
    onSuccess: () => {
      // 도감 화면은 들어올 때 잡아 둔 NEW 목록을 계속 보여 준다. 캐시만 비워 다음 방문·대시보드에서 사라지게 한다
      queryClient.setQueryData<Collectibles>(["collectibles", "me"], (data) =>
        data ? { ...data, items: data.items.map((item) => ({ ...item, isNew: false })) } : data,
      );
      void queryClient.invalidateQueries({ queryKey: dashboardQueryKey });
    },
  });
}
