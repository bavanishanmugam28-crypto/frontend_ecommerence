
import React from "react";

function Pagination({ totalPages, currentPage, setPage }) {
  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <nav className="mt-4">
      <ul className="pagination justify-content-center">

        {pages.map((page) => (
          <li
            key={page}
            className={`page-item ${currentPage === page ? "active" : ""}`}
          >
            <button
              className="page-link"
              onClick={() => setPage(page)}
            >
              {page}
            </button>
          </li>
        ))}

      </ul>
    </nav>
  );
}

export default Pagination;

