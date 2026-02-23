Array.prototype.evenNumber = function(){
    let evenValue = [];
    for(let i = 0; i<this.length; i++){
        if(this[i] % 2 === 0){
            evenValue.push(this[i]);
        }
    }
    return evenValue;
}

const arr = [1, 2, 3, 4 ,3 ,6 ,3];
// console.log(arr.evenNumber());

Array.prototype.oddNumber = function(){
    let oddValue = [];
    for (let i = 0; i < this.length; i++) {
        if(this[i] % 2 !== 0){
            oddValue.push(this[i]);
        }
    }
    return oddValue;
}

console.log(arr.oddNumber());
