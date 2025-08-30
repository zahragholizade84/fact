function fact(n){
   let result=1;
    for(let i = 1; i <=n; i++){
        result= result * i
    }
    return result;
}
let numbber = prompt("عدد را وارد کنید:");
num = +numbber;
console.log(fact(num));
