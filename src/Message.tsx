
function Message(){
    const name=''
    if (name){
        return <h1>{name}</h1>
    }
    else{
        return <h1>stringul "{name}" este gol</h1>
    }
}

export default Message