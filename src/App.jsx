import { useCallback, useEffect, useState } from 'react';
import '../styles/App.css';

import PostList from './components/PostList';
import PostForm from './components/ui/PostForm';
import MyModal from './components/ui/MyModal/MyModal';
import PostFilter from './components/PostFilter';
import MyButton from './components/ui/button/MyButton';
import { usePosts } from './hooks/usePosts';
import { PostService } from './API/PostService';
import Loader from './components/ui/Loader/Loader';

const POSTS_LOAD_DELAY_MS = 2000;

export default function App() {
  // console.log('App component rendered at:   ', new Date().toISOString());

  const [posts, setPosts] = useState([]);
  const [filter, setFilter] = useState({ sort: '', query: '' });
  const [modal, setModal] = useState(false);
  const sortedAndSearchedPosts = usePosts(posts, filter.sort, filter.query);
  const [isPostLoading, setIsPostLoading] = useState(true);

  const fetchPostsWithMinDelay = useCallback(async () => {
    const [data] = await Promise.all([
      PostService.getAll(),
      new Promise((resolve) => setTimeout(resolve, POSTS_LOAD_DELAY_MS)),
    ]);
    return data;
  }, []);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      setIsPostLoading(true);
      try {
        const data = await fetchPostsWithMinDelay();
        if (!cancelled) {
          setPosts(data);
        }
      } finally {
        if (!cancelled) {
          setIsPostLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [fetchPostsWithMinDelay]);

  const createPost = (newPost) => {
    setPosts([...posts, newPost]);
    setModal(false);
  };

  const removePost = (post) => {
    setPosts(posts.filter((p) => p.id !== post.id));
  };

  return (
    <div className="App">
      <MyButton style={{ marginTop: 30 }} onClick={() => setModal(true)}>
        Создать пост
      </MyButton>

      <MyModal visible={modal} setVisible={setModal}>
        <PostForm createNewPost={createPost} />
      </MyModal>

      <PostFilter filter={filter} setFilter={setFilter} />

      {isPostLoading ? (
        <Loader />
      ) : (
        <PostList
          removePost={removePost}
          posts={sortedAndSearchedPosts}
          title="Posts from jsonplaceholder.typicode.com"
        />
      )}
    </div>
  );
}
