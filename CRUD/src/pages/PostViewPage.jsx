import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const PostViewPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null); 
  const [isEditing, setIsEditing] = useState(false);
  const [newContent, setNewContent] = useState("");

  useEffect(() => {
    async function fetchPost() {
      try {
        const response = await fetch(`http://localhost:8080/posts/${id}`);

        if (!response.ok) {
          throw new Error(`Ошибка при получении поста: ${response.status}`);
        }

        const data = await response.json();
        console.log("Полученный ответ:", data); 

      
        setPost(data.post); 
      } catch (err) {
        console.error("Ошибка при загрузке поста:", err);
      }
    }

    fetchPost(); 
  }, [id]); 

  if (!post || typeof post !== "object") return <p>Загрузка...</p>;

  const handleDelete = async () => {
    try {
      const response = await fetch(`http://localhost:8080/posts/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`Ошибка при удалении поста: ${response.status}`);
      }

      navigate("/"); 
    } catch (err) {
      console.error("Ошибка при удалении поста:", err);
    }
  };

  const handleSave = async () => {
    try {
      const response = await fetch(`http://localhost:8080/posts/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, content: newContent }),
      });

      if (!response.ok) {
        throw new Error(`Ошибка при сохранении поста: ${response.status}`);
      }

      setIsEditing(false); 
    } catch (err) {
      console.error("Ошибка при сохранении поста:", err);
    }
  };

  const toggleEditMode = () => {
    setIsEditing(!isEditing);
    setNewContent(post.content); 
  };

  return isEditing ? (
    <form onSubmit={handleSave}>
      <div className="post-redact">
      <p>Алексей Данилов</p>
      <p>основатель группы •</p>
      <textarea
        value={newContent}
        onChange={(e) => setNewContent(e.target.value)}
      />
        <button type="submit">Сохранить</button>
        <button type="button" onClick={toggleEditMode}>
          Отменить
        </button>
      </div>
    </form>
  ) : (
    <div>
    <button className='btnClose' type="button" onClick={() => navigate('/')}>X</button>
    <div className="post-redact">
      <p>Алексей Данилов</p>
      <p>основатель группы •</p>
      <p>{post.content}</p>
      <div className="removeReplace">
      <button className="btnSubmit" onClick={toggleEditMode}>Изменить</button>
      <button className="btnRemove" onClick={handleDelete}>Удалить</button>
      </div>
    </div>
    </div>
  );
};

export default PostViewPage;
