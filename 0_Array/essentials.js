// Data Structure is a way of organizing, storing, and managing data in a computer so that we can access, modify, search, and use it efficiently


// Array is a liner data structure
// only 1 level
//Essintials only


// let arr = [1, 2, 3, 4, 5, 6, 7]
// arr.push()
// arr.pop()
// arr.unshift()
// arr.shift()
// arr[4] = 0
// arr.length



// ------------------------------
// 2nd way creating array
// let arr = new Array(3).fill(true)
// arr.psuh(10)
// arr.unshift(10)






// 1. sum of all array elements

// let arr = [1, 2, 3, 4, 5]

// let sum = 0
// for(let i = 0; i < arr.length; i++){
//   sum = sum + arr[i]
// }

// console.log("Total", sum)









// using for of loop

// let arr = [1, 2, 3, 4, 5]

// let sum = 0
// for(ele of arr){
//   sum = sum + ele
// }

// console.log("Total", sum)









// Using forEach()

// let arr = [1, 2, 3, 4, 5]

// let sum = 0
// arr.forEach((ele)=>{
//   sum = sum + ele
// })

// console.log("Total", sum)









// Using reduce()

// let arr = [1, 2, 3, 4, 5]

// let sum = 0
// arr.reduce((acc, ele)=>{
//   sum = acc + ele
//   return sum
// })

// console.log("Total", sum)









// Using while loop

// let arr = [1, 2, 3, 4, 5]

// let sum = 0
// let i = 0
// while(i < arr.length){
//   sum = sum + arr[i]
//   i++
// }

// console.log("Total", sum)









// 2. Find greatest element

// let arr = [11, 2, 3, 4, 5]

// let max = arr[0]
// for(let i = 0; i < arr.length; i++){
//   if(arr[i] > max){
//     max = arr[i]
//   }
// }

// console.log("Miximum :", max)










// 3. Find second greatest element

// let arr = [11, 2, 3, 4, 5]

// let max = Math.max(arr[0], arr[1])
// let secondMax = Math.min(arr[0], arr[1])

// for(let i = 2; i < arr.length; i++){
//   if(arr[i] > max){
//     secondMax = max
//     max = arr[i]
//   } else if(arr[i] > secondMax){
//     secondMax = arr[i]
//   }
// }

// console.log("Maximum:", max);
// console.log("Second Maximum:", secondMax);










// 4. Reverse an array with extra space

// let arr = [11, 2, 3, 4, 5]

// for(let i = arr.length -1; i >= 0; i--){
//   console.log(arr[i])
// }









// 4. Reverse an array without extra space

// let arr = [11, 2, 3, 4, 5]

// let left = 0
// let right = arr.length-1

// while(left < right){
//   let temp = arr[left]
//   arr[left] = arr[right] 
//   arr[right] = temp

//   left++
//   right--
// }

// console.log("Reverse array :", arr)













// 5. Move zero left, else positives right

// let arr = [11, 0, 3, 0, 0, 6, 7, 8, 0]

// let i = 0
// let j = 0
// while(i < arr.length){
//   if(arr[i] == 0){
//     let temp = arr[i]
//     arr[i] = arr[j]
//     arr[j] = temp

//     j++
//   }
//   i++
// }

// console.log("Zeros is left: ",arr)









// 5. Move Negative left, else positives in right

// let arr = [-1, -2, 3, 4, 9, -6, 7, -8]

// let i = 0
// let j = 0

// while(i < arr.length){
//   if(arr[i] < 0){
//     let temp = arr[i] //swap by index
//     arr[i] = arr[j] 
//     arr[j] = temp

//     j++
//   }
//   i++
// }

// console.log(arr)












// ARRAY - 2

// Array left shift by 1

// let arr = [11, 1, 3, 0, 0, 6, 7, 8, 5]

// for(let i = 0; i < arr.length-1; i++){
//   arr[i] = arr[i + 1]
// }
// console.log(arr)













// Array right shift by 1

// let arr = [11, 1, 3, 0, 0, 6, 7, 8, 5]

// for(let i = arr.length-1; i > 0; i--){
//   arr[i] = arr[i - 1]
// }
// console.log(arr)











// Array left rotation by 1

// let arr = [11, 1, 3, 0, 0, 6, 7, 8, 5]

// let first = arr[0]

// for(let i = 0; i < arr.length-1; i++){
//   arr[i] = arr[i + 1]
// }
// arr[arr.length-1] = first
// console.log(arr)











// Array right rotation by 1

// let arr = [11, 1, 3, 0, 0, 6, 7, 8, 5]

// let last = arr[arr.length-1]

// for(let i = arr.length-1; i >= 0; i--){
//   arr[i] = arr[i - 1]
// }
// arr[0] = last
// console.log(arr)











// Array left rotation by k times

// let arr = [1, 2,3, 4, 5, 6, 7, 8]

// let k = 1

// for(let j = 0; j < k; j++){
//   let first = arr[0]

//   for(let i = 0; i < arr.length-1; i ++){
//   arr[i] = arr[i + 1]
// }
// arr[arr.length-1] = first
// }

// console.log(arr)










// sum of sub array 
// target - 12

// let arr = [1, 2, 3, 7, 5]

// let target = 12
// let count = 0
// for(let i = 0; i < arr.length; i++){
  
//   let sum = 0

//   for(let j = i; j <  arr.length; j++){
//     sum = sum + arr[j]
//     if(sum == target){
//       count++
//     } 
//   }
// }
// console.log(count)





//Linear searh

// let arr = [3, 5, 7, 9, 5, 1, 90, 0]

// let target = 90

// let found = false

// for(let i = 0; i < arr.length; i++){
//   if(arr[i] === target){
//     found = true
//     console.log("Element found :", i)
//     break
//   }
// }

// if(!found){
//   console.log("Element not found")
// }






//Binay search 

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9]
// let target = 6

// let start = 0
// let end = arr.length - 1

// while(start <= end){
//   let mid = Math.floor((start + end) / 2)

//   if(arr[mid] === target){
//     console.log("Found at index :", mid)
//     break
//   } else if(arr[mid] < target ){
//     start = mid + 1
//   } else {
//     end = mid - 1
//   }
// }


