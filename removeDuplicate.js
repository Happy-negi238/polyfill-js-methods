Array.prototype.removeDuplicate = function() {
    let newArr = [];
    for(let i = 0; i<this.length; i++){
        if(!newArr.includes(this[i])){
            newArr.push(this[i]);
        }
    }
    return newArr;
}

const arr = [1, 2, 4 ,6 , 56, 23, 32];
console.log(arr.removeDuplicate());
