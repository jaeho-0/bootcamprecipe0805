import { useState } from "react";
import SearchHistoryPresenter from "./SearchHistoryPresenter";
import "./SearchHistory.css";

// 더미 데이터 (18개, 이미지 경로는 프로젝트에 맞게 수정)
const dummySearchHistory = [
  { id: 1, title: "비빔밥", image: "/images/bibimbap.jpg", date: "2025년 7월 24일 16:22", rating: 4, viewCount: 1574 },
  { id: 2, title: "떡볶이", image: "/images/tteokbokki.jpg", date: "2025년 7월 24일 16:20", rating: 4, viewCount: 1356 },
  { id: 3, title: "불고기", image: "/images/bulgogi.jpg", date: "2025년 7월 24일 16:12", rating: 4, viewCount: 1356 },
  { id: 4, title: "제육볶음", image: "/images/jeyuk.jpg", date: "2025년 7월 24일 16:05", rating: 4, viewCount: 750 },
  { id: 5, title: "김치찌개", image: "/images/kimchi.jpg", date: "2025년 7월 24일 16:15", rating: 4, viewCount: 1592 },
  { id: 6, title: "팽이버섯 덮밥", image: "/images/mushroom.jpg", date: "2025년 7월 24일 15:54", rating: 4, viewCount: 1792 },
  { id: 7, title: "카레라이스", image: "/images/curry.jpg", date: "2025년 7월 25일 11:13", rating: 4, viewCount: 1222 },
  { id: 8, title: "라면", image: "/images/ramen.jpg", date: "2025년 7월 25일 12:10", rating: 4, viewCount: 1082 },
  { id: 9, title: "갈비찜", image: "/images/galbi.jpg", date: "2025년 7월 25일 13:55", rating: 4, viewCount: 940 },
  { id:10, title: "오므라이스", image: "/images/omelet.jpg", date: "2025년 7월 26일 09:01", rating: 4, viewCount: 885 },
  { id:11, title: "스파게티", image: "/images/spaghetti.jpg", date: "2025년 7월 26일 10:10", rating: 4, viewCount: 921 },
  { id:12, title: "샐러드", image: "/images/salad.jpg", date: "2025년 7월 26일 10:30", rating: 4, viewCount: 1001 },
  { id:13, title: "된장국", image: "/images/soybean.jpg", date: "2025년 7월 26일 12:00", rating: 4, viewCount: 1300 },
  { id:14, title: "고등어조림", image: "/images/godeunguh.jpg", date: "2025년 7월 26일 13:25", rating: 4, viewCount: 1125 },
  { id:15, title: "잡채", image: "/images/japchae.jpg", date: "2025년 7월 26일 14:19", rating: 4, viewCount: 1430 },
  { id:16, title: "콩나물국", image: "/images/kongnamul.jpg", date: "2025년 7월 26일 15:01", rating: 4, viewCount: 980 },
  { id:17, title: "쌀국수", image: "/images/pho.jpg", date: "2025년 7월 27일 09:45", rating: 4, viewCount: 910 },
  { id:18, title: "토스트", image: "/images/toast.jpg", date: "2025년 7월 27일 10:35", rating: 4, viewCount: 870 },
];

const ITEMS_PER_PAGE = 6;
const FIXED_TOTAL_PAGES = 10; // 항상 10페이지까지 보이게

function SearchHistoryContainer() {
  const [page, setPage] = useState(1);

  const historyToShow = dummySearchHistory.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <SearchHistoryPresenter
      historyList={historyToShow}
      page={page}
      totalPages={FIXED_TOTAL_PAGES}
      setPage={setPage}
    />
  );
}

export default SearchHistoryContainer;
