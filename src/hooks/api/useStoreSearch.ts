import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { getStoreSearch, type StoreSearchParams } from "../../api/stores";
import type { RootState } from "../../store/store";

export function useStoreSearch(params: StoreSearchParams) {
  const withAuth = useSelector((state: RootState) => Boolean(state.auth.accessToken));

  return useQuery({
    queryKey: ["stores", "search", params, withAuth ? "authenticated" : "anonymous"],
    queryFn: () => getStoreSearch(params, withAuth),
    staleTime: 0,
    // 페이지를 옮기는 동안 이전 결과를 유지해 페이지 번호가 깜빡이지 않게 한다
    placeholderData: keepPreviousData,
  });
}
