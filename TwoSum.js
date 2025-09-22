//  i = 1, target = 9, arr.length = 4, obj {'2': 1, }
//  0  1  2   3
// [2, 7, 11, 15]

// var twoSum = function (nums, target) {
//   let obj = {}
//   for (let i = 0; i < nums.length; i++) {
//     console.log("obj: ", obj)
//     if (obj[target - nums[i]]) {
//       obj[nums[i]] = i - 1;
//       console.log("obj: ", obj)
//       return [obj[target - nums[i]], obj[nums[i]]]
//     } else {
//       obj[nums[i]] = i + 1
//     }
//   }
//   console.log("obj: ", obj)
// };

// i = 1, obj {'3': 0, '3': 1}, target = 6
// [0, 1] - index
// [3, 3] - length = 2

var twoSum = function (nums, target) {
  let obj = {}
  let arr = []
  for (let i = 0; i < nums.length; i++) {
    if (obj.hasOwnProperty(target - nums[i])) {
      arr.push(obj[target - nums[i]])
      obj[nums[i]] = i
      arr.push(obj[nums[i]])
      return arr
    } else {
      obj[nums[i]] = i
    }
  }
}


console.log(twoSum([3, 2, 4], 6))