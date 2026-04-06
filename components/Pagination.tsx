import React from 'react';

interface Props {
  page: number;
  totalPages: number;
  onPageChange: (p: number) => void;
}

const Pagination: React.FC<Props> = ({ page, totalPages, onPageChange }) => {
  const prev = () => onPageChange(Math.max(1, page - 1));
  const next = () => onPageChange(Math.min(totalPages, page + 1));

  return (
    <div className="flex items-center justify-center gap-3 mt-4">
      <button onClick={prev} disabled={page === 1} className="px-3 py-1 bg-slate-100 rounded">Prev</button>
      <span className="text-sm">{page} / {totalPages}</span>
      <button onClick={next} disabled={page === totalPages} className="px-3 py-1 bg-slate-100 rounded">Next</button>
    </div>
  );
};

export default Pagination;
