import React from 'react';
import { useParams } from 'react-router-dom';
import LibraryBrowser from '../components/Library/LibraryBrowser';
import SuttaReader from '../components/Library/SuttaReader';

const Library = () => {
  const { suttaId } = useParams();

  // If a specific sutta is selected, show the reader.
  // Otherwise, show the browser (which handles Pitaka/Nikaya levels).
  if (suttaId) {
    return <SuttaReader />;
  }

  return <LibraryBrowser />;
};

export default Library;
