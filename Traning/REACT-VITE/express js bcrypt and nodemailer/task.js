//  ✅ Array-Based Problems

// 1. Subarray with Given Sum
// Problem:
//  Given an array of integers and a target sum k, return true if a contiguous subarray adds up to k, otherwise return false.
 
// Input: arr = [1, 4, 20, 3, 10, 5], k = 33  
// Output: true  
// Explanation: Subarray [20, 3, 10] adds to 33. 

function subarrayWithSum(arr, k) {
  let sum = 0;
  const set = new Set([0]);
  for (let num of arr) {
    sum += num;
    if (set.has(sum - k)) return true;
    set.add(sum);
  }
  return false;
}
console.log(subarrayWithSum([1, 4, 20, 3, 10, 5], 33)); 



// 2. Find the First Missing Positive
// Problem:
//  Given an unsorted array, find the smallest missing positive integer.
 
// Input: [3, 4, -1, 1]  
// Output: 2 

function firstMissingPositive(nums) {
  for (let i = 0; i < nums.length; i++) {
    while (nums[i] > 0 && nums[i] <= nums.length && nums[nums[i] - 1] !== nums[i]) {
      [nums[nums[i] - 1], nums[i]] = [nums[i], nums[nums[i] - 1]];
    }
  }
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== i + 1) return i + 1;
  }
  return nums.length + 1;
}
console.log(firstMissingPositive([3, 4, -1, 1])); 



// 3. Majority Element (> n/2 times)
// Problem:
//  Find the element that appears more than n/2 times in the array. If no such element exists, return -1.
 
// Input: [2, 2, 1, 1, 2, 2]  
// Output: 2 


function majorityElement(nums) {
  let count = 0, candidate = null;
  for (let num of nums) {
    if (count === 0) candidate = num;
    count += (num === candidate) ? 1 : -1;
  }
  let freq = nums.filter(n => n === candidate).length;
  return freq > nums.length / 2 ? candidate : -1;
}
console.log(majorityElement([2, 2, 1, 1, 2, 2])); // 2


// 4. Product of Array Except Self
// Problem:
//  Return an array such that each element is the product of all elements in the array except itself (without using division).
 
// Input: [1, 2, 3, 4]  
// Output: [24, 12, 8, 6] 

function productExceptSelf(nums) {
  const n = nums.length;
  const res = Array(n).fill(1);
  let left = 1, right = 1;

  for (let i = 0; i < n; i++) {
    res[i] *= left;
    left *= nums[i];
  }

  for (let i = n - 1; i >= 0; i--) {
    res[i] *= right;
    right *= nums[i];
  }

  return res;
}

console.log(productExceptSelf([1, 2, 3, 4])); 



// 5. Maximum Sum Subarray (Kadane's Algorithm)
// Problem:
//  Find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.
 
// Input: [-2,1,-3,4,-1,2,1,-5,4]  
// Output: 6  
// Explanation: [4,-1,2,1] has the largest sum = 6 
function maxSubArray(nums) {
  let maxSum = nums[0], currSum = nums[0];
  for (let i = 1; i < nums.length; i++) {
    currSum = Math.max(nums[i], currSum + nums[i]);
    maxSum = Math.max(maxSum, currSum);
  }
  return maxSum;
}


console.log(maxSubArray([-2,1,-3,4,-1,2,1,-5,4])); 


// <!-- ✅ String-Based Problems -->
// 6. Longest Substring Without Repeating Characters
// Problem:
//  Given a string, find the length of the longest substring without repeating characters.
 
// Input: "abcabcbb"  
// Output: 3  
// Explanation: "abc" is the longest substring without duplicates. 

function lengthOfLongestSubstring(s) {
  let set = new Set(), l = 0, maxLen = 0;
  for (let r = 0; r < s.length; r++) {
    while (set.has(s[r])) set.delete(s[l++]);
    set.add(s[r]);
    maxLen = Math.max(maxLen, r - l + 1);
  }
  return maxLen;
}

console.log(lengthOfLongestSubstring("abcabcbb")); 



// 7. Check for Anagram
// Problem:
//  Write a function that checks if two strings are anagrams of each other.
 
// Input: "listen", "silent"  
// Output: true 

function isAnagram(s, t) {
  return s.split('').sort().join('') === t.split('').sort().join('');
}

console.log(isAnagram("listen", "silent")); // true


// 8. Longest Palindromic Substring
// Problem:
//  Given a string, return the longest palindromic substring.
 
// Input: "babad"  
// Output: "bab" or "aba" 



function longestPalindrome(s) {
  let start = 0, end = 0;

  function expand(l, r) {
    while (l >= 0 && r < s.length && s[l] === s[r]) l--, r++;
    return [l + 1, r - 1];
  }

  for (let i = 0; i < s.length; i++) {
    let [l1, r1] = expand(i, i);
    let [l2, r2] = expand(i, i + 1);

    if (r1 - l1 > end - start) [start, end] = [l1, r1];
    if (r2 - l2 > end - start) [start, end] = [l2, r2];
  }

  return s.substring(start, end + 1);
}

console.log(longestPalindrome("babad"));


//  9. Group Anagrams
// Problem:
//  Given an array of strings, group the anagrams together.
 
// Input: ["eat", "tea", "tan", "ate", "nat", "bat"]  
// Output: [["eat","tea","ate"], ["tan","nat"], ["bat"]] 


function groupAnagrams(strs) {
  const map = {};
  for (let str of strs) {
    const key = str.split('').sort().join('');
    if (!map[key]) map[key] = [];
    map[key].push(str);
  }
  return Object.values(map);
}


console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));




//  10. String Compression
// Problem:
//  Implement a method that performs basic string compression using counts of repeated characters.
 
// Input: "aabcccccaaa"  
// Output: "a2b1c5a3"
  


function compressString(s) {
  let result = "", count = 1;
  for (let i = 1; i <= s.length; i++) {
    if (s[i] === s[i - 1]) {
      count++;
    } else {
      result += s[i - 1] + count;
      count = 1;
    }
  }
  return result;
}


console.log(compressString("aabcccccaaa")); 
