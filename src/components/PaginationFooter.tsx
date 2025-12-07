import React from "react";

interface PaginationFooterProps {
  currentPage: number;
  totalPages: number;
  onPrevious: () => void;
  onNext: () => void;
  hasMore: boolean;
}

export const PaginationFooter: React.FC<PaginationFooterProps> = React.memo(
  ({ currentPage, totalPages, onPrevious, onNext, hasMore }) => {
    return (
      <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
        <button
          onClick={onPrevious}
          disabled={currentPage === 1}
          className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Previous
        </button>

        <div className="text-sm text-gray-600">
          Page <span className="font-semibold">{currentPage}</span> of{" "}
          <span className="font-semibold">{totalPages}</span>
        </div>

        <button
          onClick={onNext}
          disabled={!hasMore || currentPage >= totalPages}
          className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Next
        </button>
      </div>
    );
  }
);

PaginationFooter.displayName = "PaginationFooter";

export default PaginationFooter;
