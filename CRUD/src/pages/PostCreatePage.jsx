import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PostCreatePage = () => {
  const navigate = useNavigate();
  const [content, setContent] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id: 0, content }),
      });

      if (!response.ok) {
        throw new Error(`Ошибка при создании поста: ${response.status}`);
      }

      navigate('/');
    } catch (err) {
      console.error('Ошибка при отправке поста:', err);
    }
  };

  return (
    <form className='formCreate' onSubmit={handleSubmit}>
      <div className='public'>
      <p className='import'>Публикация</p>
      <p className='import'>Фото/Видео</p>
      <p className='import'>Прямой эфир</p>
      <p className='import'>Ещё</p>
      <button className='btnClose' type="button" onClick={() => navigate('/')}>X</button>
      </div>
      <textarea 
        className='textTextarea'
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Напишите ваш пост"
      />
        <button className='btnSubmit' type="submit">Опубликовать</button>
    </form>
  );
};

export default PostCreatePage;