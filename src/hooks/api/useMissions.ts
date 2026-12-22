import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getMissions } from "../../api/missions";

export const missionsQueryKey = ["missions"] as const;

export function useMissions(cursor?: number) {
  return useQuery({
    queryKey: [...missionsQueryKey, "all", cursor ?? 0],
    queryFn: () => getMissions(cursor),
    // 페이지를 옮기는 동안 이전 결과를 유지해 페이지 번호가 깜빡이지 않게 한다
    placeholderData: keepPreviousData,
  });
}
