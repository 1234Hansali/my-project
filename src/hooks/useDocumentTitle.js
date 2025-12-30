import { useEffect } from 'react';

/**
 * Custom hook to set the document title
 * @param {string} title - The title to set for the document
 */
const useDocumentTitle = (title) => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} | Book Library`;

    // Cleanup: restore previous title when component unmounts
    return () => {
      document.title = previousTitle;
    };
  }, [title]);
};

export default useDocumentTitle;
