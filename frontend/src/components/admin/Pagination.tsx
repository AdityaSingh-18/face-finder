import { useAdmin } from "../../context/AdminContext"

export const Pagination = () => {
    const { fetchPhotos, pageInfo } = useAdmin();
    return (
        <div className="flex justify-center fixed sticky items-center bottom-0 py-2 bg-white gap-2">
            <button
                disabled={pageInfo.page === 1}
                onClick={() => fetchPhotos(pageInfo.page - 1)}
                className={`${pageInfo.page === 1 ? "cursor-not-allowed" : "hover:bg-gray-400 cursor-pointer"} px-4 py-1 bg-gray-300 rounded disabled:opacity-60`}
            >
                Prev
            </button>
            <span className="px-3 py-1">
                {pageInfo.page} / {pageInfo.totalPages}
            </span>
            <button
                disabled={pageInfo.page === pageInfo.totalPages}
                onClick={() => fetchPhotos(pageInfo.page + 1)}
                className={`${pageInfo.page === pageInfo.totalPages ? "cursor-not-allowed" : "hover:bg-gray-400 cursor-pointer"} px-4 py-1 bg-gray-300 rounded disabled:opacity-60`}
            >
                Next
            </button>
        </div>
    )
}