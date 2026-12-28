// function -> set of intruction 
// syntax -> function functionname(parameter1 , parameter2){Body}

// let days=1001;

// function getyear(days){
//     let year =Math.floor(days/365);
//     days-=(365*year);
//     let month = Math.floor(days/30);
//     days-=(month*30);
//     console.log(year,month,days);
// }
// getyear(days);

// let funname =function(n){
    
//     if(n%3==0 && n%7==0){
//         console.log(true);
//         return(true);
//     }
//     else{
//         console.log("false");
//         return false;
//     }
// }

// funname(21);

// GEC -> golbal executation context 

// let a=10;
// m ="Acciojob";
// myage(3);
// func(a,n);

// let func= function(a,b){
//     console.log(b);
//     return 10;
// }

// var m=100;
// function myage()

//  GEC -> file executation -> parse (It chackes code written is correct or not ) 
//    -> Momory creation phase -> memory for all veriable is got created but not executated 
//    -> 

for(let i=1;i<=7;i++){
    console.log(dhiraj(i));

    function dhiraj(a){
        switch(a){
            case 1:
                return "Monday";
            case 2:
                return "Tuesday";
            case 3:
                return "wednesday";
            case 4:
                return "thursday";
            case 5:
                return "Friday";
            case 6:
                return "Saturday";
            case 7:
                return "Sunday";
            
        }
    }
}