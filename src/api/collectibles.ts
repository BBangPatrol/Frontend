import { authApi } from "./client";
import type { CollectibleRank } from "../types/collectibles";

export type Collectible = {
  collectibleId: number;
  name: string;
  rank: CollectibleRank;
  image: string;
  // 도감을 마지막으로 연 뒤에 얻은 수집품이면 true (전체 목록은 항상 false)
  isNew?: boolean;
};

export type DrawCollectibleResult = Collectible & {
  duplicated: boolean;
  refundPoint: number;
  currentPoint: number;
};

export type DrawCollectibleErrorResponse = {
  isSuccess: false;
  code: string;
  message: string;
  data?: null;
};

export type Collectibles = {
  items: Collectible[];
  length: number;
};

type ApiResponse<T> = {
  isSuccess: boolean;
  code: string;
  message: string;
  data: T;
};

export async function getMyCollectibles() {
  const response = await authApi.get<ApiResponse<Collectibles>>("/collectibles", {
    params: { type: "me" },
  });

  return response.data.data;
}

export async function getAllCollectibles() {
  const response = await authApi.get<ApiResponse<Collectibles>>("/collectibles", {
    params: { type: "all" },
  });

  return response.data.data;
}

// 도감에 들어왔다고 기록한다. 다음 조회부터 지금까지 얻은 수집품은 isNew 가 false 다
export async function checkCollection() {
  await authApi.post("/collectibles/checked", {});
}

export async function drawCollectible() {
  const response = await authApi.post<ApiResponse<DrawCollectibleResult>>("/collectibles", {});

  return response.data.data;
}
