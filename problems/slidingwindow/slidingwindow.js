//Given an array of integers nums and a number k, find the maximum sum of any subarray of size k.

//Input: nums = [2,1,5,1,3,2], k = 3  
//Output: 9  // [5,1,3]

export function slidingwindow(nums, k) {
  if (k <= 0 || k > nums.length) {
    return null;
  }

  let windowSum = 0;

  for (let i = 0; i < k; i++) {
    windowSum += nums[i];
  }

  let maxSum = windowSum;

  for (let i = k; i < nums.length; i++) {
    windowSum += nums[i];
    windowSum -= nums[i - k];
    maxSum = Math.max(maxSum, windowSum);
  }

  return maxSum;
}
