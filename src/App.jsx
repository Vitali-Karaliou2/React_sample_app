import { useState } from 'react';
import '../styles/App.css';
import PostForm from './components/ui/PostForm';
import PostList from './components/PostList';

export default function App() {    

    console.log('App component rendered at:   ', new Date().toISOString());

    const [posts, setPosts] = useState([
      { id: 1, title: 'Java', body: 'Java Description' }, 
      { id: 2, title: 'Python', body: 'Python Description' }, 
      { id: 3, title: 'C#', body: 'C# Description' } 
    ]); 

    const createPost = (newPost) => {
      setPosts( [...posts, newPost ] );
    }

    const removePost = (post) => {
      setPosts(posts.filter((p) => p.id !== post.id));
    }

    return (
      <div className="App">
        <PostForm createNewPost = {createPost}/>
        {posts.length > 0 
        ? <PostList removePost={removePost}  posts={posts} title='Backend'/>
        : <h1 style={{textAlign: 'center'}}>Посты не найдены</h1> }
      </div>
    );
}