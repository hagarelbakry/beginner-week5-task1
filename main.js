function multiplyBy(factor) {
    return function (number) {
        return number * factor;
    };
}

let double = multiplyBy(2);
let triple = multiplyBy(3);
let quadruple = multiplyBy(4); 

for(let i = 1 ; i <= 10 ; i++) {
    console.log(`double ${i} => ${double(i)}`);
    console.log(`triple ${i} => ${triple(i)}`);
    console.log(`quadruple ${i} => ${quadruple(i)}`);
    console.log("-------------------------------")
}