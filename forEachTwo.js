Array.prototype.forEachTwo = function(){
    for(let i = 0; i<this.length; i++){
        console.log(this[i]);
    }
}

const arr = [1, 2, 3, 6, 7, 3];
arr.forEachTwo();