function Pagination() {
  const pageSize = 6;
  const totalCount = 20;

  const pageCount = Math.ceil(totalCount / pageSize);

  let pages = range(1, pageCount);

  return (
    <>
      <nav aria-label="Page navigation example">
        <ul className="pagination">
          <li className="page-item">
            <a className="page-link" style={{ color: "black" }}>
              Previous
            </a>
          </li>
          {pages.map((page) => (
            <li key={page} className="page-item">
              <a className="page-link" style={{ color: "black" }}>
                {page}
              </a>
            </li>
          ))}

          <li className="page-item">
            <a className="page-link" style={{ color: "black" }}>
              Next
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}

export function range(startNumber: number, endNumber: number): number[] {
  const pages: number[] = [];

  for (let count = startNumber; count <= endNumber; count++) pages.push(count);
  return pages;
}

export default Pagination;
