import type { Collectible } from "../../api/collectibles";
import { COLLECTIBLE_RANK_STYLES } from "../../constants/collectibles";

type TempCollectibleProps = {
  collectible: Collectible;
  // 도감을 마지막으로 연 뒤에 얻은 수집품
  isNew?: boolean;
  onOpenDetailModal: (collectible: Collectible) => void;
};

export default function TempCollectible({ collectible, isNew = false, onOpenDetailModal }: TempCollectibleProps) {
  const rankStyle = COLLECTIBLE_RANK_STYLES[collectible.rank];

  return (
    <button
      onClick={() => onOpenDetailModal(collectible)}
      aria-label={isNew ? `${collectible.name} (새로 획득)` : undefined}
      className={`relative p-2 bg-white rounded-xl border shadow-[0px_1px_3px_0px_rgba(0,0,0,0.08)] flex justify-center items-center aspect-square overflow-hidden md:p-6 ${rankStyle.border}`}
    >
      <span className={`absolute top-3 left-3 z-10 hidden px-2 py-0.5 rounded-full font-semibold md:inline-block md:text-xs ${rankStyle.badge}`}>{rankStyle.label}</span>
      {/* 등급 배지는 모바일에서 숨기지만 NEW 는 모바일에서도 보여 준다 */}
      {isNew && <span className="absolute top-1.5 right-1.5 z-10 px-1.5 py-0.5 rounded-full bg-red text-white text-[10px] font-bold leading-none md:top-3 md:right-3 md:px-2 md:text-xs">NEW</span>}
      <img src={collectible.image} alt={collectible.name} className="size-full object-contain" />
    </button>
  );
}
