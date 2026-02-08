import '../styles/App.css';
import { useState } from 'react';

import PostItem from './components/PostItem';

export default function App() {    

    console.log('App component rendered at:   ', new Date().toISOString());

    const [posts, setPosts] = useState ([
      { id: 1, title: 'Javascript', body: 'Javascript Description' }, 
      { id: 2, title: 'Python', body: 'Python Description' }, 
      { id: 3, title: 'C#', body: 'C# Description' } 
    ]); 
    
    return (
      <div className="App">
        <h1 style={{textAlign: 'center'}}>Список постов</h1>        
        {posts.map(postItem => 
          <PostItem post={postItem} key={postItem.id}/>
        )}
      </div>
    );
}   