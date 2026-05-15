// Return the first element that appears more than once.
// If none exists, return null.

// [2, 5, 1, 2, 3, 5] → 2

export function seensetpattern(nums) {

  let set= new Set();

  for(let i = 0;i<nums.length;i++){
    if(set.has(nums[i])){
      return nums[i];
    }
    else set.add(nums[i]);
  }
  return null;
}
