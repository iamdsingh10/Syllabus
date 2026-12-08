import { useDispatch, useSelector } from "react-redux"
import { increment,decrement,incrementByValue } from "./features/counterExampleSlice/slice";

//now how do we get the counter from the store that's a next question
export function UseStoreExample(){
    // this is how we can access the counter from the store by using useSelector hook
    const counter = useSelector(state => state.counter.value)
    const dispatch = useDispatch();
    return <div>
        <button onClick={()=>{
            dispatch(increment())
        }}>Increment</button>
        {counter}
        <button onClick={()=>{
            dispatch(decrement())
        }}>Decrement</button>
        <button onClick={()=>{
            dispatch(incrementByValue(10))
        }}>IncrementBy</button>
    </div>
}