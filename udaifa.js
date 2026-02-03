// //---------------------------------------PART 1-----------------------------------------

// async function getUserData(userId) {
//   try{
//       const url = "http://api.example.com/users/" + userId;

//       //fetch returns a promise 

//       const response = await fetch(url);

//       if(!response.ok){
//          throw new Error("HTTP error");
//       }

//       //response.json() returns a Promise
//       const data = await response.json();

//       return data.name;
//   } catch(error) {
//       return "Error fetching user";
//   }

// }

//  // async function returns a Promise

//  getUserData(101).then(result => console.log(result));

 
//  //------------------------------------------PART B----------------------------------------------

//  //________________________PROBLEM 1________________________

//  function checkAnagram(str1, str2) {

//     const cleanStr1 = str1
//        .toLowerCase()
//        .replace(/\s+/g, "")
//        .split("")
//        .sort()
//        .join("");

//     const cleanStr2 = str2
//        .toLowerCase()
//        .replace(/\s+/g, "")
//        .split("")
//        .sort()
//        .join("");

// return cleanStr1 === cleanStr2;
    
//  }  

//  console.log(checkAnagram("Listen", "silent"));
//  console.log(checkAnagram("Dormitory", "Dirty Room"))
//  console.log(checkAnagram("Hello", "World"));       


//  //_____________________Problem 2__________________________

//  function groupInventory(items) {
//     const result = {};

//     for (let i = 0; i < items.length; i++) {
    
// // convert item to lowercase to follow constraint
//         const item = items[i].toLowerCase();

//         // if item already exists, increase count
//         if (result[item]) {
//             result[item]++;
//         } else {
//              // first time seeing this item
//              result[item] = 1;
//         }
//     }

//     return result;
//  }

//  console.log(
//     groupInventory(["Apple", "banana", "APPLE", "orange", "Banana"])
//  )

//------------------------------------PART C-------------------------------------

// Time Complexity : O(n²)

// function findTargetIndices(nums, target) {
//     for (let i = 0; i < nums.length; i++) {
//       for (let j = i + 1; j < nums.length; j++) {
//         if (nums[i] + nums[j] === target) {
//             return [i + j];
//         }
//       }
//     }
// }

// Time Complexity: O(n)

// function findTargetIndices(nums, target) {
//     const map = {}; // stores number

//     for (let i = 0; i < nums.length; i++) {
//         const needed = target - nums[i];

//         // check if the needed number already exists
//         if (map[needed] !== undefined) {
//             return [map[needed], i];
//         }

//         // store current number with its index
//         map[nums[i]] = i;
//     }
// }

