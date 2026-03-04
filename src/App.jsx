import { useMemo, useState } from 'react';
import '../styles/App.css';
import PostForm from './components/ui/PostForm';
import PostList from './components/PostList';
import MySelect from './components/ui/select/MySelect';
import MyInput from './components/ui/input/MyInput';

export default function App() {    

    // console.log('App component rendered at:   ', new Date().toISOString());

    const [posts, setPosts] = useState([
      { id: 1, title: 'Java', body: 'Java Description' }, 
      { id: 2, title: 'Python', body: 'Python Description' }, 
      { id: 3, title: 'C#', body: 'C# Description' } 
    ]); 

    const [selectedSort, setSelectedSort] = useState(''); 
    const [searchQuery, setSearchQuery] = useState('');

    const sortedPosts = useMemo( () => {
      console.log('Отработала функция сортировки массива постов');
      if (selectedSort) {
        return [...posts].sort((a,b) =>  
                a[selectedSort].localeCompare(b[selectedSort]));
      }
      return posts;       
    }, [ selectedSort, posts]);   

    const sortedAndSearchedPosts = useMemo( () => { 
      return sortedPosts.filter(post =>  
         post.title.toLowerCase().includes(searchQuery.toLowerCase())); 
    }, [searchQuery, sortedPosts]);  
    
    const createPost = (newPost) => {
      setPosts( [...posts, newPost ] );
    }

    const removePost = (post) => {
      setPosts(posts.filter((p) => p.id !== post.id));
    }

    const sortPosts = (sort) => {
      setSelectedSort(sort); 
    }

    return (
      <div className="App">
          <PostForm createNewPost = {createPost}/>
          <MyInput
            value={searchQuery}           
            onChange={event => setSearchQuery(event.target.value)}
            placeholder = "Поиск..." >
          </MyInput>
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
          {sortedAndSearchedPosts.length > 0 
            ? <PostList removePost={removePost}  posts={sortedAndSearchedPosts} title='Backend'/>
            : <h1 style={{textAlign: 'center'}}>Посты не найдены</h1> }
      </div>
    );
}