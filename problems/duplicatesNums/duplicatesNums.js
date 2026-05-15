//Return true if array contains duplicates, else false.
//Input: c
//Output: true

export function duplicatesNums(nums) {
  const setNum = new Set();

  for (let i = 0; i < nums.length; i++) {
    if (setNum.has(nums[i])) {
      return true;
    }
    setNum.add(nums[i]);
  }

  return false;
}
