import { useState } from "react";
import FavoritesPresenter from "./FavoritesPresenter";
import "./Favorites.css";

// 더미 데이터 (18개, 이미지 경로는 프로젝트에 맞게 수정)
const dummyFavorites = [
  { id: 1, title: "비빔밥", image: "/images/bibimbap.jpg", date: "ㅤㅤ", rating: 4, viewCount: 1574 },
  { id: 2, title: "떡볶이", image: "/images/tteokbokki.jpg", date: "ㅤ", rating: 4, viewCount: 1356 },
  { id: 3, title: "불고기", image: "/images/bulgogi.jpg", date: "ㅤ", rating: 4, viewCount: 1356 },
  { id: 4, title: "제육볶음", image: "/images/jeyuk.jpg", date: "ㅤ", rating: 4, viewCount: 750 },
  { id: 5, title: "김치찌개", image: "/images/kimchi.jpg", date: "ㅤ", rating: 4, viewCount: 1592 },
  { id: 6, title: "팽이버섯 덮밥", image: "/images/mushroom.jpg", date: "ㅤㅤ", rating: 4, viewCount: 1792 },
  { id: 7, title: "카레라이스", image: "/images/curry.jpg", date: "ㅤ", rating: 4, viewCount: 1222 },
  { id: 8, title: "라면", image: "/images/ramen.jpg", date: "ㅤ", rating: 4, viewCount: 1082 },
  { id: 9, title: "갈비찜", image: "/images/galbi.jpg", date: "ㅤ", rating: 4, viewCount: 940 },
  { id:10, title: "오므라이스", image: "/images/omelet.jpg", date: "ㅤ", rating: 4, viewCount: 885 },
  { id:11, title: "스파게티", image: "/images/spaghetti.jpg", date: "ㅤ", rating: 4, viewCount: 921 },
  { id:12, title: "샐러드", image: "/images/salad.jpg", date: "ㅤ", rating: 4, viewCount: 1001 },
  { id:13, title: "된장국", image: "/images/soybean.jpg", date: "ㅤ", rating: 4, viewCount: 1300 },
  { id:14, title: "고등어조림", image: "/images/godeunguh.jpg", date: "ㅤ", rating: 4, viewCount: 1125 },
  { id:15, title: "잡채", image: "/images/japchae.jpg", date: "ㅤ", rating: 4, viewCount: 1430 },
  { id:16, title: "콩나물국", image: "/images/kongnamul.jpg", date: "ㅤ", rating: 4, viewCount: 980 },
  { id:17, title: "쌀국수", image: "/images/pho.jpg", date: "ㅤ", rating: 4, viewCount: 910 },
  { id:18, title: "토스트", image: "/images/toast.jpg", date: "ㅤ", rating: 4, viewCount: 870 },
];

const ITEMS_PER_PAGE = 6;
const FIXED_TOTAL_PAGES = 10; // 항상 10페이지까지 보이게

function FavoritesContainer() {
  const [page, setPage] = useState(1);

  const favoritesToShow = dummyFavorites.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <FavoritesPresenter
      favoritesList={favoritesToShow}
      page={page}
      totalPages={FIXED_TOTAL_PAGES}
      setPage={setPage}
    />
  );
}

export default FavoritesContainer;
