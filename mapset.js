nums1 = [1,2,2,1,6,8,9]
nums2 = [2,2,8,9,6]
let set1=new Set(nums1);
let set2=new Set(nums2);
let arr=[]

for(i of set1){
    if(set2.has(i)){
        arr.push(i);
    }
}
console.log(arr);