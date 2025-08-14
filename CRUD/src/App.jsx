import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import PostsListPage from "./pages/PostsListPage";
import PostCreatePage from "./pages/PostCreatePage";
import PostViewPage from "./pages/PostViewPage.jsx";
import "./app.css"

const App = () => {
  return (
    <Router>
      <Routes>
          <Route path="/" element={<PostsListPage />} />
          <Route path="/posts/new" element={<PostCreatePage />} />
          <Route path="/posts/:id" element={<PostViewPage />} />
      </Routes>
    </Router>
  );
};

export default App;
