import '../styles/App.css';
import PostItem from './components/PostItem';

export default function App() {    

    console.log('App component rendered at:   ', new Date().toISOString());

    return (
      <div className="App">
        <PostItem value="222" item = {{id: 0}} number ={10}/>
      </div>
    );
}