// // Qno.1 For a array with marks of students find the average marks of the entire class.
 let arr = [10, 5, 15]

let sum = arr.reduce((preVal , nextVal) => {
    return preVal + nextVal;
})

let average = sum/arr.length;
console.log(`sum : ${sum} Average : ${average}`)

 // Qno.2 Create an array with the given length(n) and fill with 0;
 let n1 = Number(prompt("Enter length of array"))
   let ar = new Array(n1).fill(0)
/  console.log(ar)

  // Qno.3 Create an array with the given length (n) and store natural numbers from 1 to n.
  let naturalNum = new Array(10).fill(0)
   // with for loop
  for (let i = 0; i<naturalNum.length; i++){
       naturalNum[i] = i + 1;
  }
  console.log(naturalNum)

//   // with forEach loop
  naturalNum.forEach((item, index) => {
    naturalNum[index] = index + 1;
  })
  console.log(naturalNum)

// // Qno.4 Consider an array of mcu heroes ([ironman, captain , black widow, hulk, black panther])
// // now:
let heroes  = ["ironman", "captain", "black widow", "hulk", "panther"]
console.log(heroes)
// // a) Add spiderman at the end and thor at the start.
heroes.push("spiderman");
heroes.unshift("thor")
console.log(heroes)

// // b) Remove black widow and add hawkeye in its place.
heroes.splice(3,1, "hawkeye")
console.log(heroes)

// // C) check whether captain is present in the array.
let heroesInc = heroes.includes("captain");
 console.log(heroesInc)

// // Qno.5 How to check if given thing is array or not? how to convert other datatypes to array?
// what if we try to convert an object into an array?
let test = "qasim";
console.log(Array.isArray(test))
 // let tested = Array.from(test) // method 1 convert to string in array
let tested = test.split("") // method 2 convert to string in array
 console.log(tested)

// // Qno6 We have three variables a ,b ,c , d. a contains any number, b contains any string
// // c contains any object, and d contains any array. Can we create an array from all
// // these four varibles? If yes, How?
let a = 1;
let b = "qasim";
let c = {
    Name : "Javeed",
    age : 23
};
let d = [1,2,3,4]
console.log(Array.of(a,b, c,d))

// // Qno.7 Check whether given string is palindrome or not
// madam, baab,
 let Str = prompt("Enter the string");
 let newStr = Str.split('').reverse().join("")
if(Str === newStr){
    console.log("Pallindrome")
} else {
    console.log("Not Pallindrome")
}
console.log(newStr)

// Qno.8 Capitalize the first letter of every word in a sentence.
let strr = "hello how are you";
let newStrr = strr.split(' ').map((elem) => {
    return elem.charAt(0).toUpperCase() + elem.slice(1)
})
let finalResult = newStrr.join(" ")
console.log(finalResult)

// // Qno.9 find the max number in array
let Arr = [3,1,4,2,5]
let max = Arr[0];

for(let i = 1; i <= Arr.length; i++){
    if(max < Arr[i]){
        max = Arr[i]
    }
}
console.log(max)

// // Qno.10 find the min number in array
let Arr1 = [3,2,1,4,5]
 let min = Arr1[0];

 for(let i = 1; i <= Arr1.length; i++){
    if(min > Arr1[i]){
        min = Arr1[i]
    }
 }
console.log(min)


// // Qno.11 find the max second number in array
let arr2 = [10,30,56,43,64,24,60]
let maxNum = Math.max(arr2[0], arr2[1])
let SmaxNum = Math.min(arr2[0], arr2[1])

for(let i = 2; i < arr2.length; i++){
    if(arr2[i] > maxNum){
        SmaxNum = maxNum;
        maxNum = arr2[i];
    }
    else if(arr2[i] > SmaxNum  && maxNum != SmaxNum){
        SmaxNum = arr2[i]
    }
}
console.log(`Maximum Number is ${maxNum} and Second number is ${SmaxNum}`)


// Q no 12 how to reverse the whole array not using to in-built function
let arrRev = [10,20,30,40,50,60,70,80,90]
let ii = 0 , j = arrRev.length-1;

while(ii != j){

    let temp = arrRev[ii];
    arrRev[ii] = arrRev[j];
    arrRev[j] = temp;
    i++;
    j--
}
console.log(arrRev)


// Q 13 how to rearrange the array like left side to all 0 and right side to 1
let moveArr = [1,0,0,1,1,1,0,0,1]
let x = 0;
let y = 0;

while(x < moveArr.length){

    if(moveArr[x] === 0){
        let temp = moveArr[x];
        moveArr[x] = moveArr[y];
        moveArr[y] = temp;
        y++
    }
    x++
}
console.log(moveArr)

// Qno.14 Bubble sort in array
console.log("bubble sort")
let arr1 = [10, 5, 14, 1, 3];
console.log(arr1)
let n2 = arr.length;

for(let i = 0; i < n-1; i++){
    for(let j = 0; j < n-1-i; j++){
        if(arr[j] > arr[j+1]){
            let temp = arr[j]
            arr[j] = arr[j+1]
            arr[j+1] = temp;
        }
    }
    console.log("step by step solution ")
    console.log(arr)
}
console.log("Final solution ")
 console.log(arr)

// Qno 15 how to sort an array selection sort
let selectArr = [10,5,3,12,8,15]
let n = selectArr.length;

for(let i = 0; i < n-1; i++){
    let minIndexArr = i;
for(let j = i +1; j < n; j++){
    if( selectArr[minIndexArr] > selectArr[j]) minIndexArr = j;
}
   if(minIndexArr != i){
    let temp = selectArr[minIndexArr];
    selectArr[minIndexArr] = selectArr[i];
    selectArr[i] = temp;
   }

}
console.log(selectArr)

// Qno.16 insertion sort
let insertArr = [10,5,8,13,12,7] 
for(let i = 1; i < n; i++){
    let keyArr = insertArr[i]; // keyArr = 5;
    let j = i - 1; // j=10

    while(j >= 0 && insertArr[j] > keyArr){
      insertArr[j+1] = insertArr[j]
      j--
    }

    insertArr[j+1] = keyArr;
}
console.log(insertArr)



// Qno.17 how to rotate the array from right to left by one step
let rotateArrRtL = [1, 2, 3, 4, 5];
// 2,3,4,5
let copyArr = rotateArrRtL[0];

for (let i = 0; i < rotateArrRtL.length - 1; i++) {
  rotateArrRtL[i] = rotateArrRtL[i + 1];
}
rotateArrRtL[rotateArrRtL.length - 1] = copyArr;
console.log(rotateArrRtL);

// Qno.17 rotate the array from left to right by one step
let rotateArrLtR = [1, 2, 3, 4, 5];
let copyArr1 = rotateArrLtR[rotateArrLtR.length - 1];

for (let i = rotateArrLtR.length - 1; i > 0; i--) {
  rotateArrLtR[i] = rotateArrLtR[i - 1];
}
rotateArrLtR[0] = copyArr1;
console.log(rotateArrLtR);

// Qno.18 how to right to left rotate by k value step like one , two three...
// Method 1
let rotateby2step = [1, 2, 3, 4, 5];
let k3 = Number(prompt("Enter the number"));
k3 = k3 % rotateby2step.length; // agar k = 5 length of array = 5 tu rotate nhi hoga is count check karne k liye lagaya hain
// agar 6 tu 1 dafa 7 hoga tu 2 dafa.........
let count = 0;
for (let j = 0; j < k; j++) {
  count++;
  let copy3 = rotateby2step[0];
  for (let i = 0; i < rotateby2step.length - 1; i++) {
    rotateby2step[i] = rotateby2step[i + 1];
  }
  rotateby2step[rotateby2step.length - 1] = copy3;
}
console.log(rotateby2step);
console.log(count);

// Qno.17  Method 2
// right to left rotate by k value
let rotateby2step1 = [1, 2, 3, 4, 5];
let tempArr = [rotateby2step1.length]
let k2 = Number(prompt("Enter the number"));
k2 = k2 % rotateby2step1.length; 

  for (let i = 0; i < rotateby2step1.length; i++) {
    tempArr[i] = rotateby2step1[(i+k2) % rotateby2step1.length];
  }
console.log(tempArr)

// Qno.18 Mothed 3
// left to right rotate by k value
let ar2 = [1, 2, 3, 4, 5];
let al = ar2.length;
let temps = new Array(al);
 let sk = Number(prompt("Enter the value"));
sk = sk % al;

for(let i=al; i>=0; i--){
    temps[(i + sk) % al] = ar2[i]
}
console.log(temps)


// Qno.17 method 4  very short and best method from both method 1 and 2. and using of left to right
let rotateArray1 = [1,2,3,4,5]
let nn1 = rotateArray1.length;
let k1 = Number(prompt("Enter the k value"))
k1 = k1 % nn1;
reveseArr(0, k1 -1)
reveseArr(k1 , nn1-1)
reveseArr(0, nn1-1)
console.log(rotateArray1)

function reveseArr(i,j){
    while(i<j){
        let temp = rotateArray[i];
        rotateArray[i] = rotateArray[j]
        rotateArray[j] = temp;
        i++;
        j--;
    }
}


//  Qno.18 method 3  very short and best method from both method 1 and 2. and using of right to left
let rotateArray = [1,2,3,4,5]
let nn = rotateArray.length;
let k = Number(prompt("Enter the k value"))
k = k % nn;
reveseArr(0, nn-1)
reveseArr(0, k -1)
reveseArr(k , nn-1)
console.log(rotateArray)

function reveseArr(i,j){
    while(i<j){
        let temp = rotateArray[i];
        rotateArray[i] = rotateArray[j]
        rotateArray[j] = temp;
        i++;
        j--;
    }
}


// Qno.19 how to remove duplicates from the sorted array? 
let duplicatesArr = [0,0,1,1,1,2,2,3]
function sortedArr(num){
    let j = 1;
    for(let i = 0; i < num.length-1; i++){
       if(num[i] != num[i+1]){
          num[j] = num[i+1]
          j++
       }
    }
    return j;
}
let jArr = sortedArr(duplicatesArr);
console.log('first sorted numbers ' + jArr)
 console.log(duplicatesArr)


 // Qno.20 how to merge the two sorted array?
 let array1 = [2,3,4];
 let array2 = [1,5,6,8]
 let merge = new Array(array1.length + array2.length);
 let i=j=k=0;

 while(i < array1.length && j < array2.length){
    if(array1[i] < array2[j]){
        merge[k++] = array1[i++]
    }
    else{
        merge[k++] = array2[j++]
    }
 }

 while(j < array2.length){
    merge[k++] = array2[j++]
 }
console.log(merge)


// Qno.21 Best time buy to sell stock form array?
let sellArr = [7,1,3,5,6,4]
function sellSock(prices){
    let maxProfit = 0;
    let min = prices[0]

for(let i = 0; i < prices.length; i++){
    if(prices[i] < min) min = prices[i];
    let profit = prices[i] - min;
    maxProfit = Math.max(maxProfit, profit)
}
return maxProfit;
}
let resultArr = sellSock(sellArr)
console.log(resultArr)



// Qno.22 how to Sort the color in the form of numbers
let sortArr = [0, 1, 1, 1, 1, 0, 1, 0, 2, 1, 2];
function colorArr(color) {
  let i = 0,
    j = 0,
    k = color.length - 1;
  while (i < k) {
    if (color[i] === 0) {
      let temp = color[i];
      color[i] = color[j];
      color[j] = temp;
      j++;
      i++;
    } else if (color[i] === 2) {
      let temp = color[i];
      color[i] = color[k];
      color[k] = temp;
      k--;
    } else i++;
  }
  return color;
}
 let resultColorArr = colorArr(sortArr);
 console.log(resultColorArr)


 // Qno.23 how to find maximum Subarray using by Kadana's Algorithm?
 let subArr = [-2,0,2,1,-2,-3,4,5]
 function subArray(nums){
   let sum = 0;
   let max = -Infinity;
   for(let i = 0; i < nums.length; i++){
       sum += nums[i]
       max = Math.max(max , sum)
       if(sum > 0) sum = 0;
   }
   return max;
 }
 let resultSubArr = subArray(subArr)
 console.log(resultSubArr)


 // Qno.24 How to find Majority Element using by Moore's voting Algorithm?
function majorityElement(nums) {
    let ans = nums[0], count = 1;

    // Step 1: Find candidate
    for (let i = 1; i < nums.length; i++) {
        if (count == 0) {
            ans = nums[i];
            count = 1;
        } else if (ans == nums[i]) {
            count++;
        } else {
            count--;
        }
    }

    // Step 2: Verify candidate
    count = 0;
    for (let num of nums) {
        if (num === ans) count++;
    }

    return count > Math.floor(nums.length / 2) ? ans : null;
}

// Test
console.log(majorityElement([2,2,1,1,1,2,2,2,2,3,3,3,3])); // 2
console.log(majorityElement([1,2,3,4])); // null (no majority)

