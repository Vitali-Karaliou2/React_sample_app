import classes from './MyButton.module.css'

export default function MyButton({children, ...props}) {

    // console.log('MyButton component rendered at:   ', new Date().toISOString());    

    return (
        <button {...props} className = {classes.myBtn}>
            {children}
        </button>
    );
}