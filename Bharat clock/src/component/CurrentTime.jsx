let CurrentTime=()=>{
    let time=new Date();
    return(
<p> this is clock time:{time.toLocaleDateString()} -
    {" "} 
    {time.toLocaleTimeString()}
</p>
    )

}
export default CurrentTime;