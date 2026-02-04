import '../styles/App.css';
import PostItem from './components/PostItem';

export default function App() {    

    console.log('App component rendered at:   ', new Date().toISOString());

    return (
      <div className="App">
        <PostItem/>
        <PostItem/>
        <PostItem/>
      </div>
    );
}