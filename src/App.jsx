import '../styles/App.css';

export default function App() {    

    console.log('App component rendered at:   ', new Date().toISOString());

    return (
      <div className="App">
        <div className="post">
          <div className="post__content">
            <strong>1. JavaScript</strong>
            <div>
              JavaScript - язык программирования.  
            </div>
          </div>
          <div className="post__btns">
            <button>Удалить</button>
          </div>
        </div>
      </div>
    );
}