Array.prototype.addArrayNumber = function(value = 0){
    for(let i = 0; i<this.length; i++){
        if(Number.isInteger(this[i])){
            value = value + this[i];
        }
    }
    return value;
}

const arr = [1, 2, 3, 6, 7, 3];
console.log(arr.addArrayNumber());
