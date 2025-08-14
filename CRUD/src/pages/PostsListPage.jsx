import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const PostsListPage = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("http://localhost:8080/posts");

        if (!response.ok) {
          throw new Error(`Ошибка при получении данных: ${response.status}`);
        }

        const data = await response.json();
        setPosts(data);
      } catch (err) {
        console.error("Ошибка при загрузке постов:", err);
      }
    }
    fetchData();
  }, []);


  return (
    <>
    <div className="flex">
      <button className="btn">
        <Link className="btnLink" to="/posts/new">Создать пост</Link>
      </button>

      <ul className=" list">
        {posts.map((post) => (
          <li key={post.id} className="post">
            <Link className="link" to={`/posts/${post.id}`}>∨</Link>
            <img src="" alt="" />
            <div>
              <p>Алексей Данилов</p>
              <p>основатель группы •</p>
              <p>{post.content}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </>
  );
};

export default PostsListPage;
