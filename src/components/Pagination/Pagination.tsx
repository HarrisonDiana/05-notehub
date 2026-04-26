import ReactPaginateImport from "react-paginate";
import type { ComponentClass } from "react";
import type { ReactPaginateProps } from "react-paginate";
const ReactPaginate = (ReactPaginateImport as unknown as { default: ComponentClass<ReactPaginateProps> }).default;
import css from "./Pagination.module.css";



interface PaginationProps {
  totalPages: number;
  activePage: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  totalPages,
  activePage,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <ReactPaginate
      pageCount={totalPages}
      forcePage={activePage - 1}
      onPageChange={({ selected }) => onPageChange(selected + 1)}
      previousLabel="←"
      nextLabel="→"
      breakLabel="..."
      containerClassName={css.pagination}
      activeClassName={css.active}
    />
  );
}