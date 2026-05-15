//Given a string s, return the first non-repeating character.
//If none exists, return null.

//Input: "aabbcde"
//Output: "c"

export function frequencycounting(input) {
  const map = new Map();

  // Step 1: count frequency
  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    map.set(char, (map.get(char) || 0) + 1);
  }

  // Step 2: find first non-repeating
  for (let i = 0; i < input.length; i++) {
    if (map.get(input[i]) === 1) {
      return input[i];
    }
  }

  return null;
}
