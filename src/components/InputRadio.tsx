import React, { useReducer } from 'react'
interface State{
    value: string;
}
interface Action{
    type: "SET_RADIO"
    payload: string
}
function reducer(state: State, action: Action): State {
    switch(action.type){
        case "SET_RADIO":
            return{...state, value: action.payload};
        default:
            return state;
    }
}
function InputRadio() {
    const [state, dispatch] = useReducer(reducer, {value: "Nam"});
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>{
        dispatch({type: "SET_RADIO", payload: e.target.value});
    };
  return (
    <div>
        <input type="radio" value="Nam"  checked={state.value === "Nam"} onChange={handleChange}/><span>Nam</span><br />
        <input type="radio" value="Nữ"  checked={state.value === "Nữ"} onChange={handleChange}/><span>Nữ</span><br />
        <input type="radio" value="Khác" checked={state.value === "Khác"} onChange={handleChange}/><span>Khác</span>
        <p>Selected gender: {state.value}</p>
    </div>
  )
}

export default InputRadio