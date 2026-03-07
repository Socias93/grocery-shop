function Pagination() {
  const pageSize = 6;
  const totalCount = 20;

  const pageCount = Math.ceil(totalCount / pageSize);

  const pages: number[] = [];

  for (let count = 1; count <= pageCount; count++) pages.push(count);

  return (
    <>
      <nav aria-label="Page navigation example">
        <ul className="pagination">
          <li className="page-item">
            <a className="page-link">Previous</a>
          </li>
          {pages.map((page) => (
            <li key={page} className="page-item">
              <a className="page-link"> {page} </a>
            </li>
          ))}

          <li className="page-item">
            <a className="page-link">Next</a>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default Pagination;
