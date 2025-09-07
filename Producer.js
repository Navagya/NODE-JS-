function calcArea(rad,PI=3.14){
    return PI*rad*rad;
}
function getvalues(val1, val2,...vals){
    console.log(val1, val2, vals);
}
console.log(calcArea(25,5));
getvalues(10,20,30,40);

// export {calcArea, getvalues}

module.exports={
    calcArea,
    getvalues
}