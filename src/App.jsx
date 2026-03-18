import { useMemo, useState } from 'react';
import '../styles/App.css';

import PostList from './components/PostList';
import PostForm from './components/ui/PostForm';
import MyModal from './components/ui/MyModal/MyModal';
import PostFilter from './components/PostFilter';
import MyButton from './components/ui/button/MyButton';

export default function App() {    

    // console.log('App component rendered at:   ', new Date().toISOString());

    const [posts, setPosts] = useState([
      { id: 1, title: 'Java', body: 'Java Description' }, 
      { id: 2, title: 'Python', body: 'Python Description' }, 
      { id: 3, title: 'C#', body: 'C# Description' } 
    ]); 

    const [filter, setFilter] = useState({sort: '', query: ''});
    const [modal, setModal] = useState(false);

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
      setModal(false);
    }

    const removePost = (post) => {
      setPosts(posts.filter((p) => p.id !== post.id));
    }

    return (
      <div className="App">
          <MyButton style={{marginTop: 30}} onClick={() => setModal(true)}>
            Создать пост
          </MyButton>

          <MyModal visible={modal} setVisible={setModal}>
            <PostForm createNewPost={createPost}/>
          </MyModal>

          <PostFilter
            filter={filter} 
            setFilter={setFilter}
          />  

          <PostList 
            removePost={removePost} 
            posts={sortedAndSearchedPosts} 
            title='Backend'
          />
      </div>
    );
}