import { useState } from 'react';
import MyInput from './input/MyInput';
import MyButton from './button/MyButton';

export default function PostForm({createNewPost}) {

    // console.log('PostForm component rendered at:   ', new Date().toISOString());    

    const [post, setPost] = useState ({title: '', body: ''});
        
    const addNewPost = (event) => {
        event?.preventDefault();
      
        // ✅ Проверяем, что поля не пустые
        if (!post.title.trim() || !post.body.trim()) {
            alert('Заполните все поля!');
            return;
        }
      
        const newPost = {
            id: Date.now(),   
            title: post.title.trim(), 
            body: post.body.trim() 
        };
    
        createNewPost(newPost);
        setPost({ title: '', body: '' }); // ✅ Очищаем форму  
    };

    return (
        <form onSubmit={addNewPost}>
          <MyInput 
            value={post.title}
            type="text" 
            onChange={event => setPost({
              ...post, // ✅ Правильный spread синтаксис
              title: event.target.value 
          })}
            placeholder='Название поста'
          />
          <MyInput 
            value={post.body}
            type="text" 
            onChange={event => setPost({
              ...post, // ✅ Правильный spread синтаксис  
              body: event.target.value
            })}
            placeholder='Описание поста'/>
          <MyButton type="submit">Создать пост</MyButton>
        </form>
    );
}