import { useMemo, useState } from 'react';
import '../styles/App.css';

import PostList from './components/PostList';
import PostForm from './components/ui/PostForm';
import PostFilter from './components/PostFilter';

export default function App() {    

    // console.log('App component rendered at:   ', new Date().toISOString());

    const [posts, setPosts] = useState([
      { id: 1, title: 'Java', body: 'Java Description' }, 
      { id: 2, title: 'Python', body: 'Python Description' }, 
      { id: 3, title: 'C#', body: 'C# Description' } 
    ]); 

    const [filter, setFilter] = useState({sort: '', query: ''});

    const sortedPosts = useMemo( () => {
      console.log('Отработала функция сортировки массива постов');
      if (filter.sort) {
        return [...posts].sort((a,b) =>  
                a[filter.sort].localeCompare(b[filter.sort]));
      }
      return posts;       
    }, [ filter.sort, posts]);   

    const sortedAndSearchedPosts = useMemo( () => { 
      return sortedPosts.filter(post =>  
         post.title.toLowerCase().includes(filter.query.toLowerCase())); 
    }, [filter.query, sortedPosts]);  
    
    const createPost = (newPost) => {
      setPosts( [...posts, newPost ] );
    }

    const removePost = (post) => {
      setPosts(posts.filter((p) => p.id !== post.id));
    }

    return (
      <div className="App">
          <PostForm createNewPost = {createPost}/>
          <PostFilter
            filter={filter} 
            setFilter={setFilter}
          />  

          {sortedAndSearchedPosts.length > 0 
            ? <PostList 
                removePost={removePost}  
                posts={sortedAndSearchedPosts} 
                title='Backend'
              />
            : <h1 style={{textAlign: 'center'}}>Посты не найдены</h1> }
      </div>
    );
}