export function ContentEditableExample(){
    return <div className="container">
        <label>Edit Text</label>
        <div className="text-area" contentEditable={true}>

        </div>
        <input/>
        <button>Find</button>
    </div>
}