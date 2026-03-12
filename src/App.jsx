import "./styles/global.css";
import { useState, useRef } from "react";
import { Outlet } from "react-router-dom";
import Header from "./components/Header/Header";
import FavoritesProvider from "./context/FavoritesContext.jsx";
import BookModal from "./pages/BookDetailsModal";
import DebugProvider from "./hooks/useDebugFavorites.jsx";

function App() {
  const [searchData, setSearchData] = useState(null);
  const [selectedBookId, setSelectedBookId] = useState(null);
  const searchBarRef = useRef();

  const handleHomeClick = () => {
    searchBarRef.current?.reset();
    setSearchData(null);
  };

  return (
    <>
      <FavoritesProvider>
        {/* debugger is placed inside context to debug */}
        <DebugProvider name="App.jsx, indre wrapper">
          <Header
            onSelectData={setSearchData}
            searchBarRef={searchBarRef}
            onHomeClick={handleHomeClick}
          />
          <main>
            <Outlet context={{ searchData, setSelectedBookId }} />
          </main>
          {selectedBookId && (
            <BookModal
              bookId={selectedBookId}
              onClose={() => setSelectedBookId(null)}
            />
          )}
        </DebugProvider>
      </FavoritesProvider>
    </>
  );
}

export default App;
