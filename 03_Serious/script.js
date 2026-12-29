// 1. Move all zeros to the end, dont touch order

// let arr = [1, 2, 0, 5, 4, 0, 8, 0, 5, 0, 0]
// let j = 0

// for(let i = 0; i < arr.length; i++){
//     if(arr[i] !== 0){
//       let temp = arr[i]
//       arr[i] = arr[j]
//       arr[j] = temp

//       j++
//     }
// }
// console.log(arr)









// 2. Remove duplicates

// let arr = [1, 2, 0, 1, 4, 1, 8, 0, 5, 0, 0]

// let newArr = []

// for(let i = 0; i < arr.length; i++){
//   if(!newArr.includes(arr[i])){
//     newArr.push(arr[i])
//   }
// }
// console.log(newArr)











// 3. second max elemnt of array

// let arr = [11, 12, 4, 6, 7,5, 3, 8]

// let max = -Infinity
// let Secondmax = -Infinity

// for(let i = 0; i < arr.length; i++){
//   if(arr[i] > max){
//     Secondmax = max
//     max = arr[i]
//   } else if(arr[i] > Secondmax && arr[i] < max){
//     Secondmax = arr[i]
//   }
// }
// console.log(max)
// console.log(Secondmax)












// 4. Put all negative numbres in left

// let arr = [1, -3, 6, 8, -4, 1, 7]

// let j = 0

// for(let i = 0; i < arr.length; i++){
//   if(arr[i] < 0){
//     let temp = arr[i] 
//     arr[i] = arr[j]
//     arr[j] = temp
//     j++
//   }
// }

// console.log(arr)











// 5. Liner search

// Q1. Find the target element
// let arr = [10, 20, 30, 40, 50];
// let target = 30;
// let found  = false

// for (let i = 0; i < arr.length; i++) {
//   if(arr[i] === target){
//     console.log("Found :", arr[i])
//     found = true
//     break
//   }
// }

// if(!found){
//   console.log("Not found target..")
// }









// 6. Binary search

// let arr = [1, 2, 3, 4, 5, 6, 7]
// let target = 6

// let start = 0
// let end = arr.length - 1

// while(start <= end){

//   let mid = Math.floor((start + end) / 2)

//   if(arr[mid] === target){
//     console.log("Found :", mid)
//     break
//   } else if(target > arr[mid]){
//     start = mid + 1
//   } else if(target < arr[mid]){
//     end = mid - 1
//   }
// }








// // @SORT
// 7. Bubble sort

// let arr = [9, 2, 1, 4, 3, 6, 7]


// for(let i = 0; i < arr.length; i++){
//   for(let j = 0; j < arr.length - 1 - i; j++){
//     if(arr[j] > arr[j + 1]){
//       let temp = arr[j]
//       arr[j] = arr[j + 1]
//       arr[j + 1] = temp
//     }
//   }
// }

// console.log(arr)











// 8. Selection sort

// let arr = [5, 1, 8, 10, 7, 12]


// for(let i = 0; i < arr.length-1; i++){
//   let min = i
//   for(let j = i +1; j < arr.length; j++){
//     if(arr[j] < arr[min]){
//       min = j
//     }
//   }
//   if(min !== i){
//     let temp = arr[min]
//     arr[min] = arr[i]
//     arr[i] = temp
//   }
// }

// console.log(arr)









// 2-D array

// 1572. Matrix Diagonal Sum

// let arr = [
//   [1, 2, 3], 
//   [4, 5, 6], 
//   [7, 8, 9]
// ]

// let left = 0
// let right = 0

// for(let i = 0; i < arr.length; i++){
//   left += arr[i][i] 
//   right += arr[i][arr.length-1-i]
// }

// console.log(right + left)

