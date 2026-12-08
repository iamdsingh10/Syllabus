import { useReducer, useState } from "react";

function counterReducer(state,action){
    let newState= state;
    switch(action.type){
        case 'Increament': {
            newState= newState + 1;
            break;
        }
        case 'Decreament': {
            newState -= 1;
            break;
        }
        case 'Inc_By': {
            newState =newState + action.addBy;
            break;
        }
        case 'Dec_By': {
            newState =newState - action.diffBy;
            break;
        }
    }
    return newState;
}

export default function useReducerExample(){
    const [diff,setDiff] = useState('');
    const [counter, dispatch] = useReducer(counterReducer,0);

    return <div>
        <div>
        <button onClick={()=>{
            dispatch({type: 'Increament'})
        }}>Increament</button>
        </div>
        <div>{counter}</div>
        <div>
        <button onClick={()=>{
            dispatch({type: 'Decreament'})
        }}>Decreament</button>
        </div>
        <div>
            <input type="text" value={diff} onChange={(e)=>{setDiff(e.target.value)}}/>
            <button onClick={()=>{
                dispatch({type: 'Inc_By', addBy: Number(diff)})
                setDiff("")
            }}>INC_BY</button>
            <button onClick={()=>{
                dispatch({type: 'Dec_By', diffBy: Number(diff)})
                setDiff("")
            }}>DEC_BY</button>
        </div>
    </div>
}