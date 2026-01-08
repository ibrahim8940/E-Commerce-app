import React from "react";

const Pagination = ({ page, setPage, totalPages, maxVisible = 3 }) => {
  // Calculate visible page numbers
  const getVisiblePages = () => {
    let start = Math.max(1, page - Math.floor(maxVisible / 2));
    let end = start + maxVisible - 1;

    if (end > totalPages) {
      end = totalPages;
      start = Math.max(1, end - maxVisible + 1);
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  const visiblePages = getVisiblePages();

  if (totalPages === 0) return null;

  return (
    <div className="flex justify-center items-center gap-2 mt-12 mb-6">
      {/* Prev */}
      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
        className="px-3 py-1 border rounded disabled:opacity-40 bg-red-500 text-white"
      >
        Prev
      </button>

      {/* First page + ellipsis */}
      {visiblePages[0] > 1 && (
        <>
          <button
            onClick={() => setPage(1)}
            className="px-3 py-1 border rounded hover:bg-gray-200"
          >
            1
          </button>
          <span className="px-1">…</span>
        </>
      )}

      {/* Visible pages */}
      {visiblePages.map((p) => (
        <button
          key={p}
          onClick={() => setPage(p)}
          className={`px-3 py-1 border rounded transition ${
            page === p ? "bg-black text-white" : "hover:bg-gray-200"
          }`}
        >
          {p}
        </button>
      ))}

      {/* Last page + ellipsis */}
      {visiblePages[visiblePages.length - 1] < totalPages && (
        <>
          <span className="px-1">…</span>
          <button
            onClick={() => setPage(totalPages)}
            className="px-3 py-1 border rounded hover:bg-gray-200"
          >
            {totalPages}
          </button>
        </>
      )}

      {/* Next */}
      <button
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
        className="px-3 py-1 border rounded disabled:opacity-40 bg-red-500 text-white"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
