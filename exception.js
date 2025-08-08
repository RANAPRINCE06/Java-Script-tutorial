try{
    console.log(a);
}
catch(Hii){
    console.log("you did a mistake "+Hii)
}
finally{
    console.log("code successfully execute")
}

//type error
let num=1;
try{
    num.toUpperCase();
}
catch(err){
    console.log("it is invalid "+err)
}
finally{
    console.log("code successfully")
}