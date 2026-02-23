Array.prototype.mapTwo = function(){
    let mapValue = [];
    for(let i = 0; i<this.length; i++){
        let value = this[i] * 2;
        mapValue.push(value);
    }
    return mapValue;
}

const arr = [1, 2, 3, 4 ,3 ,6 ,4 ,3];
console.log(arr.mapTwo());
