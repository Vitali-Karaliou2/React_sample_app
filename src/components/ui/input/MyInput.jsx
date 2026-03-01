import classes from './MyInput.module.css';

export default function MyInput(props) {

    // console.log('MyInput component rendered at:   ', new Date().toISOString());    

    return (
        <input className={classes.myInput} {...props}/>
    );
}