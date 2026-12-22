import { http, HttpResponse } from "msw";
import { getMockAuthState } from "../utils/auth";

// data
import { unauthorized } from "../data/common";
import { allCollectionListResponse, collectionDrawDuplicateResponse, collectionDrawResponse, collectionListResponse } from "../data/collectibles";
import { apiUrl } from "../../../api/config";

let currentPoint = 1250;
let drawCount = 0;
// 도감 확인 전에는 마지막 두 수집품을 NEW 로 내려준다
let collectionChecked = false;

export const collectiblesHandlers = [
    // [get] 수집품 목록 조회
    http.get(apiUrl("collectibles"), ({ request }) => {
        if (getMockAuthState(request) !== "valid") {
            return HttpResponse.json(unauthorized, { status: 401 });
        }

        const type = new URL(request.url).searchParams.get("type");
        if (type === "all") return HttpResponse.json(allCollectionListResponse);
        const items = collectionListResponse.data.items.map((item, index, list) => ({ ...item, isNew: !collectionChecked && index >= list.length - 2 }));
        return HttpResponse.json({ ...collectionListResponse, data: { ...collectionListResponse.data, items } });
    }),

    // [post] 도감 확인 기록
    http.post(apiUrl("collectibles/checked"), ({ request }) => {
        if (getMockAuthState(request) !== "valid") {
            return HttpResponse.json(unauthorized, { status: 401 });
        }

        collectionChecked = true;
        return new HttpResponse(null, { status: 204 });
    }),

    // [post] 수집품 뽑기
    // 신규 수집품과 중복 수집품을 번갈아 응답
    http.post(apiUrl("collectibles"), ({ request }) => {
        if (getMockAuthState(request) !== "valid") {
            return HttpResponse.json(unauthorized, { status: 401 });
        }

        if (currentPoint < 100) {
            return HttpResponse.json(
                {
                    isSuccess: false,
                    code: "POINT400",
                    message: "포인트가 부족합니다.",
                },
                { status: 400 },
            );
        }

        const duplicated = drawCount % 2 === 1;
        currentPoint -= duplicated ? 80 : 100;
        drawCount += 1;

        const response = duplicated ? collectionDrawDuplicateResponse : collectionDrawResponse;
        return HttpResponse.json(
            {
                ...response,
                data: { ...response.data, currentPoint },
            },
            { status: duplicated ? 200 : 201 },
        );
    }),
];
