import { useCallback, useEffect, useState } from 'react';
import '../styles/App.css';

import PostList from './components/PostList';
import PostForm from './components/ui/PostForm';
import MyModal from './components/ui/MyModal/MyModal';
import PostFilter from './components/PostFilter';
import MyButton from './components/ui/button/MyButton';
import { usePosts } from './hooks/usePosts';
import { PostService } from './API/PostService';

export default function App() {
  // console.log('App component rendered at:   ', new Date().toISOString());

  const [posts, setPosts] = useState([]);
  const [filter, setFilter] = useState({ sort: '', query: '' });
  const [modal, setModal] = useState(false);
  const sortedAndSearchedPosts = usePosts(posts, filter.sort, filter.query);

  const fetchPosts = useCallback(async () => {
    const data = await PostService.getAll();
    setPosts(data);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const data = await PostService.getAll();
      if (!cancelled) {
        setPosts(data);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const createPost = (newPost) => {
    setPosts([...posts, newPost]);
    setModal(false);
  };

  const removePost = (post) => {
    setPosts(posts.filter((p) => p.id !== post.id));
  };

  return (
    <div className="App">
      <button onClick={fetchPosts}>GET POSTS</button>
      <MyButton style={{ marginTop: 30 }} onClick={() => setModal(true)}>
        Создать пост
      </MyButton>

      <MyModal visible={modal} setVisible={setModal}>
        <PostForm createNewPost={createPost} />
      </MyModal>

      <PostFilter filter={filter} setFilter={setFilter} />

      <PostList
        removePost={removePost}
        posts={sortedAndSearchedPosts}
        title="Posts from jsonplaceholder.typicode.com"
      />
    </div>
  );
}
