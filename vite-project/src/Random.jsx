function Random(){
    let randomnum=Math.random()*1000;
    return(
        <p style={{"background-color":'#776691'}}>
            random number is:{Math.random(randomnum)}
        </p>
    )

}
export default Random;