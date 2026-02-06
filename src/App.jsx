import '../styles/App.css';
import PostItem from './components/PostItem';

export default function App() {    

    console.log('App component rendered at:   ', new Date().toISOString());

    return (
      <div className="App">
        <PostItem post={{id: 1, title: 'Javascript', body: 'Javascript Description'}}/>
        <PostItem post={{id: 2, title: 'Python', body: 'Python Description'}}/>
        <PostItem post={{id: 3, title: 'С#', body: 'С# Description'}}/>
      </div>
    );
  }   