Array.prototype.maxNumber = function(){
    let maxValue = this[0];
    for(let i = 1; i<this.length; i++){
        if(maxValue < this[i]){
            maxValue = this[i];
        }else{
            maxValue  = maxValue;
        }
    }
    return maxValue;
}

const arr = [2, 0, 45, 67 , 5, 2, 1000 ];
// console.log(arr.maxNumber());

Array.prototype.minNumber = function(){
    let minValue = this[0];
    for(let i = 1; i<this.length; i++){
        if(minValue < this[i]){
            minValue = minValue;
        }else{
            minValue  = this[i];
        }
    }
    return minValue;
}

console.log(arr.minNumber())
