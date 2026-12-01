let fruit =[10 , 20, 3 ,1, 20,-2,40,110];

function increse(a){
    for(let i=0;i<fruit.length;i++){
        if(i%2!==0){
            fruit[i]=fruit[i]**2;
        }
    }
    return fruit;
}
console.log(increse(5));