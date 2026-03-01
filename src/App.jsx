import { useState } from 'react';
import '../styles/App.css';
import PostForm from './components/ui/PostForm';
import PostList from './components/PostList';
import MySelect from './components/ui/select/MySelect';

export default function App() {    

    console.log('App component rendered at:   ', new Date().toISOString());
    // console.log('App component rendered at:   ', new Date().toISOString());

    const [posts, setPosts] = useState([
      { id: 1, title: 'Java', body: 'Java Description' }, 
      { id: 2, title: 'Python', body: 'Python Description' }, 
      { id: 3, title: 'C#', body: 'C# Description' } 
    ]); 

    const [selectedSort, setSelectedSort] = useState(); 

    const createPost = (newPost) => {
      setPosts( [...posts, newPost ] );
    }

    const removePost = (post) => {
      setPosts(posts.filter((p) => p.id !== post.id));
    }

    const sortPosts = (sort) => {
      setSelectedSort(sort); 
      setPosts([...posts].sort((a,b) => a[sort].localeCompare(b[sort])));
    }

    return (
      <div className="App">
          <PostForm createNewPost = {createPost}/>
          <hr style={{margin: '15px 0'}}/>
          <div>
            <MySelect
                value={selectedSort}
                onChange={sortPosts}
                defaultValue = "Сортировка"
                options = {[
                  {value: 'title', name: 'По названию'},
                  {value: 'body', name: 'По описанию'},
                ]}
            />
          </div>
          {posts.length > 0 
            ? <PostList removePost={removePost}  posts={posts} title='Backend'/>
            : <h1 style={{textAlign: 'center'}}>Посты не найдены</h1> }
      </div>
    );
}