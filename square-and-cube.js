Array.prototype.arraySquare = function (){
    let squareValue = [];
    for(let i = 0; i<this.length; i++){
        let value = this[i] * this[i];
        squareValue.push(value);
    }
    return squareValue;
}

const arr = [1, 2, 3, 4 ,5 ,6 ,4 ,3];
// console.log(arr.arraySquare());

Array.prototype.arrayCube = function (){
    let cubeValue = [];
    for(let i = 0; i<this.length; i++){
        let value = this[i] * this[i] * this[i];
        cubeValue.push(value);
    }
    return cubeValue;
}
console.log(arr.arrayCube());
