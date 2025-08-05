import "./Favorites.css";

function renderStars(rating) {
  return (
    <span className="favorites-stars">
      {"★".repeat(rating)}
      {"☆".repeat(5 - rating)}
    </span>
  );
}

function getPageNumbers(page, totalPages) {
  const arr = [];
  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) arr.push(i);
  } else {
    if (page <= 3) arr.push(1, 2, 3, 4, "...", totalPages);
    else if (page >= totalPages - 2) arr.push(1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
    else arr.push(1, "...", page - 1, page, page + 1, "...", totalPages);
  }
  return arr;
}

function FavoritesPresenter({ favoritesList, page, totalPages, setPage }) {
  const pageNumbers = getPageNumbers(page, totalPages);

  return (
    <div className="favorites-bg">
      <div className="favorites-widebox">
        <h2 className="favorites-title">즐겨찾기</h2>
        <div className="favorites-list-grid">
          {favoritesList.map((item) => (
            <div className="favorites-card" key={item.id}>
              <img src={item.image} alt={item.title} className="favorites-image" />
              <div className="favorites-info">
                <div className="favorites-name">{item.title}</div>
                <div className="favorites-date">{item.date}</div>
                <div className="favorites-starrow">
                  {renderStars(item.rating)}
                  <span className="favorites-view">조회수 {item.viewCount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="favorites-pagination">
          <button
            className="pagination-btn"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >{"<"}</button>
          {pageNumbers.map((num, idx) =>
            num === "..." ? (
              <span className="pagination-ellipsis" key={idx}>...</span>
            ) : (
              <button
                className={`pagination-btn${page === num ? " active" : ""}`}
                key={num}
                onClick={() => setPage(num)}
              >
                {num}
              </button>
            )
          )}
          <button
            className="pagination-btn"
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >{">"}</button>
        </div>
      </div>
    </div>
  );
}

export default FavoritesPresenter;
