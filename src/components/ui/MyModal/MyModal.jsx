import cl from './MyModal.module.css';

export default function MyModal({ children, visible, setVisible }) {

  // console.log('MyModal component rendered at:   ', new Date().toISOString()); 
  
  const rootClasses = [cl.myModal];

  if (visible) {
    rootClasses.push(cl.active);
  }

  return (
    <div
      className={rootClasses.join(' ')}
      onClick={() => setVisible(false)}
    >
      <div
        className={cl.myModalContent}
        onClick={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}