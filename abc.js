let dhiraj=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18];
let start=0;
let end=dhiraj.length-1;
let target=18
while(true){
    let mid=Math.floor((start+end)/2);
    if(dhiraj[mid]==target){
        console.log(target,mid);
        return;
    }
    else if(dhiraj[mid]>target){end=mid-1}
    else if(dhiraj[mid]<target){start=mid+1}
}