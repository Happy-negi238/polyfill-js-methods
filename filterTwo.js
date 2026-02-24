Array.prototype.filterTwo = function(userfn){
    const filterValue = [];
    for(let i = 0; i<this.length; i++){
        if(userfn(this[i]) === true){
            filterValue.push(this[i]);
        }
    }
    return filterValue;
}

const arr = [1, 2, 3, 4 ,3 ,6 ,3, 56, 23, 32];
const newValue = arr.filterTwo((e) => e > 4);
console.log(newValue);
