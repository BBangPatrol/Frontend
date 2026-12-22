import { api, authApi } from "./client";

export type StoreBakery = {
  id: number;
  name: string;
  region: string;
  address: string;
  lat: number;
  lon: number;
  phone: string;
  hours: string;
  avgRating: number | null;
  signatureMenu: string;
  image: string | null;
  summary: string | null;
  content: string;
};

export type StoreReview = {
  id: number;
  writerId: number;
  writerName: string;
  writerImageUrl: string;
  rating: number;
  content: string;
  keywords: number[];
  images: string[];
  thumbnails: string[];
  likeCount: number;
  isLike: boolean;
  date: string;
};

export type StoreDetail = {
  bakery: StoreBakery;
  visitCnt: number;
  likes: boolean;
};

export type StoreReviews = {
  reviews: StoreReview[];
  count: number;
  pageInfo: {
    page: number;
    size: number;
    totalElements: number;
    totalPages: number;
    hasNext: boolean;
  };
};

export type StoreAttraction = {
  contentId: string;
  category: string;
  name: string;
  address: string;
  imageUrl: string;
  lat: number;
  lng: number;
  distance: number;
  tel: string;
  // TourAPI가 내려주는 이미지 공공누리 유형 (Type1 = 제1유형, Type3 = 제3유형 변경금지).
  // 지금은 표시에 쓰지 않고, 유형 확인과 후속 처리를 위해 받아 둔다.
  copyrightType: string | null;
};

export type StoreAttractions = {
  attractions: StoreAttraction[];
};

export type StoreSearchSort = "visit" | "rating";

export type StoreSearchBakery = {
  id: number;
  name: string;
  image: string | null;
  avgRating: number | null;
  lat: number;
  lon: number;
  signatureMenu: string;
};

export type StoreSearchResult = {
  bakery: StoreSearchBakery;
  visitCnt: number;
  likes: boolean;
};

// 백엔드 BakeryService.SEARCH_PAGE_SIZE 와 같아야 한다. 커서(건너뛴 개수)를 계산하는 데 쓴다
export const STORE_SEARCH_PAGE_SIZE = 20;

export type StoreSearch = {
  result: StoreSearchResult[];
  cursorPageInfo: {
    size: number;
    hasNext: boolean;
    nextCursor: number | null;
    totalElements: number;
  };
};

export type StoreSearchParams = {
  sort: StoreSearchSort;
  name?: string;
  cursor?: number;
  favoriteOnly?: boolean;
};

export type ReceiptAnalysisResult = {
  bakeryName: string;
  date: string;
  amount: number;
  menu: string;
  verificationToken: string;
};

export type ReceiptMatchResult = ReceiptAnalysisResult & {
  storeId: number;
  storeName: string;
};

export type VisitResult = {
  visitId: number;
  visitDetailId: number;
  point: number;
};

export type CreateReviewResult = {
  reviewId: number;
};

export type ReviewLikeResult = {
  likes: boolean;
};

export type StoreFavoriteResult = {
  likes: boolean;
};

export type UpdateReviewParams = {
  storeId: string;
  reviewId: number;
  rating: number;
  content: string;
  deleteKeywordIds?: number[];
  keywordIds?: number[];
  deleteImages?: number[];
  reviewImages?: File[];
};

export type StoreApiErrorResponse = {
  isSuccess: false;
  code: string;
  message: string;
  data?: null;
};

type ApiResponse<T> = {
  isSuccess: boolean;
  code: string;
  message: string;
  data: T;
};

export type StoreDetailErrorResponse = ApiResponse<null>;

export async function getStoreSearch({ sort, name, cursor, favoriteOnly }: StoreSearchParams, withAuth = false) {
  const client = withAuth ? authApi : api;
  const response = await client.get<ApiResponse<StoreSearch>>("/stores/search", {
    params: {
      sort,
      name,
      cursor,
      favoriteOnly,
    },
  });

  return response.data.data;
}

export async function toggleStoreFavorite({ storeId }: { storeId: number }) {
  const response = await authApi.post<ApiResponse<StoreFavoriteResult>>(`/stores/${storeId}/favorites`, {});

  return response.data.data;
}

export async function getStoreDetail(storeId: string) {
  const response = await api.get<ApiResponse<StoreDetail>>(`/stores/${storeId}/detail`);

  return response.data.data;
}

export async function getStoreReviews(storeId: string, page = 0, withAuth = false) {
  const client = withAuth ? authApi : api;
  const response = await client.get<ApiResponse<StoreReviews>>(`/stores/${storeId}/reviews`, {
    params: { page },
  });

  return response.data.data;
}

export async function toggleReviewLike({ storeId, reviewId }: { storeId: string; reviewId: number }) {
  const response = await authApi.post<ApiResponse<ReviewLikeResult>>(`/stores/${storeId}/reviews/${reviewId}/like`, {});

  return response.data.data;
}

export async function getStoreAttractions(storeId: string) {
  const response = await api.get<ApiResponse<StoreAttractions>>(`/stores/${storeId}/attractions`);

  return response.data.data;
}

export async function analyzeReceipt({ storeId, receipt }: { storeId: string; receipt: File }) {
  const formData = new FormData();
  formData.append("receipt", receipt);

  const response = await authApi.post<ApiResponse<ReceiptAnalysisResult>>(`/stores/${storeId}/visit-verifications`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
    timeout: 0,
  });

  return response.data.data;
}

export async function analyzeReceiptWithoutStore({ receipt }: { receipt: File }) {
  const formData = new FormData();
  formData.append("receipt", receipt);

  const response = await authApi.post<ApiResponse<ReceiptMatchResult>>("/visit-verifications", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    timeout: 0,
  });

  return response.data.data;
}

export async function createVisit({ storeId, totalAmount, date, verificationToken }: { storeId: string; totalAmount: number; date: string; verificationToken: string }) {
  const response = await authApi.post<ApiResponse<VisitResult>>(`/stores/${storeId}/visits`, { totalAmount, date, verificationToken });

  return response.data.data;
}

export async function createReview({ storeId, visitDetailId, rating, content, keywordIds, reviewImages }: { storeId: string; visitDetailId: number; rating: number; content: string; keywordIds: number[]; reviewImages: File[] }) {
  const formData = new FormData();
  formData.append("visitDetailId", String(visitDetailId));
  formData.append("rating", String(rating));
  formData.append("content", content);
  keywordIds.forEach((keywordId) => formData.append("keywordIds", String(keywordId)));
  reviewImages.forEach((reviewImage) => formData.append("reviewImages", reviewImage));

  const response = await authApi.post<ApiResponse<CreateReviewResult>>(`/stores/${storeId}/reviews`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data.data;
}

export async function updateReview({ storeId, reviewId, rating, content, deleteKeywordIds = [], keywordIds = [], deleteImages = [], reviewImages = [] }: UpdateReviewParams) {
  const formData = new FormData();
  formData.append("rating", String(rating));
  formData.append("content", content);
  deleteKeywordIds.forEach((keywordId) => formData.append("deleteKeywordIds", String(keywordId)));
  keywordIds.forEach((keywordId) => formData.append("keywordIds", String(keywordId)));
  deleteImages.forEach((imageId) => formData.append("deleteImages", String(imageId)));
  reviewImages.forEach((reviewImage) => formData.append("reviewImages", reviewImage));

  const response = await authApi.patch<ApiResponse<CreateReviewResult>>(`/stores/${storeId}/reviews/${reviewId}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data.data;
}

export async function deleteReview({ storeId, reviewId }: { storeId: number; reviewId: number }) {
  await authApi.delete<ApiResponse<null>>(`/stores/${storeId}/reviews/${reviewId}`);
}
