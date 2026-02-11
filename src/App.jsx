import '../styles/App.css';
import { useState } from 'react';

import PostList from './components/PostList';

export default function App() {    

    console.log('App component rendered at:   ', new Date().toISOString());

    const [posts, setPosts] = useState ([
      { id: 1, title: 'Java', body: 'Java Description' }, 
      { id: 2, title: 'Python', body: 'Python Description' }, 
      { id: 3, title: 'C#', body: 'C# Description' } 
    ]); 

    return (
      <div className="App">
        <PostList posts={posts} title='Frontend'/>
      </div>
    );
}   