Array.prototype.mapTwo = function(userfn){
    const updatedValue = [];
    for(let i = 0; i<this.length; i++){
        updatedValue.push(userfn(this[i]));
    }
    return updatedValue;
}

const arr = [1, 2, 3, 4, 5, 6, 7, 8];
const newValue = arr.mapTwo((e) => e * 2);
console.log(newValue);
