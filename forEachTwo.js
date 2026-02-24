Array.prototype.forEachTwo = function(userfn){
    for(let i = 0; i<this.length; i++){
        userfn(this[i]);
    }
}

const arr = [1, 2, 3, 6, 7, 3];
arr.forEachTwo((e) => console.log(e));
