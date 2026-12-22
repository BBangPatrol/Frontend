import { authApi } from "./client";

export type MissionStatus = "notReceived" | "inProgress" | "completed" | "failed";

export type Mission = {
  id: number;
  title: string;
  description: string;
  count: number;
  targetCount: number;
  startDate: string | null;
  endDate: string | null;
  completedDate: string | null;
  status: MissionStatus;
  missionType: string;
};

export const MISSION_PAGE_SIZE = 20;

export type Missions = {
  missions: Mission[];
  cursorPageInfo: {
    size: number;
    hasNext: boolean;
    nextCursor: number | null;
    totalElements: number;
  };
};

export type MissionReward = {
  earnPoint: number;
  totalPoint: number;
};

type ApiResponse<T> = {
  isSuccess: boolean;
  code: string;
  message: string;
  data: T;
};

export async function getMissions(cursor?: number) {
  const response = await authApi.get<ApiResponse<Missions>>("/missions", {
    params: { filter: "all", cursor, size: MISSION_PAGE_SIZE },
  });

  return response.data.data;
}

export async function collectMissionPoint(missionId: number) {
  const response = await authApi.patch<ApiResponse<MissionReward>>(`/missions/${missionId}`, {});

  return response.data.data;
}
