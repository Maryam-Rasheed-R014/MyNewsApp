import React, { useState } from "react";
import Newscontainer from "./components/newscontainer";
import Navbar from "./components/navbar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoadingBar from "react-top-loading-bar";

const App = () => {
  const [progress, setProgress] = useState(0);

  return (
    <div>
      <Router>
        <LoadingBar height={3} color="#f11946" progress={progress} />

        <Navbar />

        <Routes>
          <Route
            exact
            path="/"
            element={
              <Newscontainer
                setProgress={setProgress}
                key="general"
                pagesize={10}
                category="general"
              />
            }
          />
          <Route
            exact
            path="/science"
            element={
              <Newscontainer
                setProgress={setProgress}
                key="science"
                pagesize={10}
                category="science"
              />
            }
          />
          <Route
            exact
            path="/business"
            element={
              <Newscontainer
                setProgress={setProgress}
                key="business"
                pagesize={10}
                category="business"
              />
            }
          />
          <Route
            exact
            path="/sports"
            element={
              <Newscontainer
                setProgress={setProgress}
                key="sports"
                pagesize={10}
                category="sports"
              />
            }
          />
          <Route
            exact
            path="/health"
            element={
              <Newscontainer
                setProgress={setProgress}
                key="health"
                pagesize={10}
                category="health"
              />
            }
          />
          <Route
            exact
            path="/entertainment"
            element={
              <Newscontainer
                setProgress={setProgress}
                key="entertainment"
                pagesize={10}
                category="entertainment"
              />
            }
          />
          <Route
            exact
            path="/technology"
            element={
              <Newscontainer
                setProgress={setProgress}
                key="technology"
                pagesize={10}
                category="technology"
              />
            }
          />
        </Routes>
      </Router>
    </div>
  );
};

export default App;
