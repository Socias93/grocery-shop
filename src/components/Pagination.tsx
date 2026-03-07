import { range } from "./utils";

interface Props {
  pageSize: number;
  totalCount: number;
  selectedPage: number;
  setSelectedPage(page: number): void;
}

function Pagination({
  pageSize,
  totalCount,
  selectedPage,
  setSelectedPage,
}: Props) {
  const pageCount = Math.ceil(totalCount / pageSize);

  let pages = range(1, pageCount);

  if (pageCount === 1) return null;

  return (
    <>
      <nav aria-label="Page navigation example">
        <ul className="pagination">
          {selectedPage > 1 ? (
            <li className="page-item">
              <a
                onClick={() => setSelectedPage(selectedPage - 1)}
                className="clickable page-link"
                style={{ color: "black" }}>
                Previous
              </a>
            </li>
          ) : null}
          {pages.map((page) => (
            <li key={page} className="page-item">
              <a
                onClick={() => setSelectedPage(page)}
                className={`clickable page-link ${page === selectedPage ? "bg-dark text-white" : ""}`}
                style={{ color: "black" }}>
                {page}
              </a>
            </li>
          ))}

          {selectedPage < pageCount ? (
            <li className="page-item">
              <a
                onClick={() => setSelectedPage(selectedPage + 1)}
                className="clickable page-link"
                style={{ color: "black" }}>
                Next
              </a>
            </li>
          ) : null}
        </ul>
      </nav>
    </>
  );
}

export default Pagination;
