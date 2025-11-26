import './pagination.css';

const Pagination = ({ page, setPage }) => {
  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={() => setPage(prev => prev - 1)}>
        Prev
      </button>
      <p className="page-no">{page}</p>
      <button onClick={() => setPage(prev => prev + 1)}>Next</button>
    </div>
  );
};
export default Pagination;
