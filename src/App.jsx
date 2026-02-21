import { useState } from 'react';
import '../styles/App.css';
import MyButton from './components/ui/button/MyButton';
import MyInput from './components/ui/input/MyInput';

import PostList from './components/PostList';

export default function App() {    

    console.log('App component rendered at:   ', new Date().toISOString());

    const [posts1, setPosts1] = useState ([
      { id: 1, title: 'Java', body: 'Java Description' }, 
      { id: 2, title: 'Python', body: 'Python Description' }, 
      { id: 3, title: 'C#', body: 'C# Description' } 
    ]); 
	
    const [posts2, setPosts2] = useState ([
      { id: 4, title: 'Javascript', body: 'Javascript Description' }, 
      { id: 5, title: 'Typescript', body: 'Typescript Description' }, 
      { id: 6, title: 'React', body: 'React Description' } 
    ]); 

    const [posts3, setPosts3] = useState ([
      { id: 7, title: 'MS SQL Server', body: 'MS SQL Server Description' }, 
      { id: 8, title: 'Oracle', body: 'Oracle Description' } 
    ]); 	
    
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    
    const addNewPost = (event) => {
    event?.preventDefault();
  
    // ✅ Проверяем, что поля не пустые
    if (!title.trim() || !body.trim()) {
      alert('Заполните все поля!');
      return;
    }
  
    const newPost = {
      id: Date.now(),   
      title: title.trim(), 
      body: body.trim() 
    };

    setPosts1([...posts1, newPost]);
    setTitle('');
    setBody('');
  };

    return (
      <div className="App">
        <form>
          <MyInput 
            value={title}
            type="text" 
            onChange = {(event) => setTitle(event.target.value)}
            placeholder='Название поста'
          />
          <MyInput 
            value={body}
            type="text" 
            onChange = {(event) => setBody(event.target.value) }
            placeholder='Описание поста'/>
          <MyButton onClick = {addNewPost}>Создать пост</MyButton>
        </form>
        <PostList posts={posts2} title='Frontend'/>
        <PostList posts={posts1} title='Backend'/>
        <PostList posts={posts3} title='Databases'/>
      </div>
    )
}