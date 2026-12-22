import usePageTitle from "../../hooks/usePageTitle";
import { useState } from "react";
import PageHeader from "../../components/common/PageHeader";
import Pagination from "../../components/common/Pagination";
import PageStatus from "../../components/common/PageStatus";
import MissionList from "../../components/mission/MissionList";
import { useCollectMissionPoint } from "../../hooks/api/useCollectMissionPoint";
import { MISSION_PAGE_SIZE } from "../../api/missions";
import { useMissions } from "../../hooks/api/useMissions";
import medalIcon from "@/assets/images/missionPage/medal.svg";

export default function MissionPage() {
  usePageTitle("미션");

  const [page, setPage] = useState(1);
  // 커서는 "건너뛴 개수"라 원하는 페이지로 바로 이동할 수 있다
  const cursor = page > 1 ? (page - 1) * MISSION_PAGE_SIZE : undefined;
  const missionsQuery = useMissions(cursor);
  const collectPointMutation = useCollectMissionPoint();

  if (missionsQuery.isPending) return <PageStatus message="미션을 불러오는 중입니다." isLoading />;
  if (missionsQuery.isError || !missionsQuery.data) return <PageStatus message="미션을 불러오지 못했습니다." showBackButton={missionsQuery.isError} />;

  return (
    <main className="w-full p-4 flex flex-col gap-5 md:max-w-213 md:mx-auto md:gap-8">
      <PageHeader title="미션 현황" subTitle="다양한 미션 수행으로 포인트를 얻어보세요!" icon={medalIcon} />
      <MissionList
        missions={missionsQuery.data.missions}
        collectingMissionId={collectPointMutation.isPending ? collectPointMutation.variables : null}
        collectedMissionId={collectPointMutation.isSuccess ? collectPointMutation.variables : null}
        onCollectPoint={(missionId) => collectPointMutation.mutate(missionId)}
      />
      <Pagination page={page} totalPages={Math.ceil(missionsQuery.data.cursorPageInfo.totalElements / MISSION_PAGE_SIZE)} onPageChange={setPage} />
    </main>
  );
}
