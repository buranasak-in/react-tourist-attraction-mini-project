export function appendUniqueKeyword(currentInput = "", keyword = "") {
    const cleanKeyword = keyword.trim();
    if (!cleanKeyword) {
      return currentInput;
    }
  
    const existingWords = currentInput
      .trim()
      .split(/\s+/)
      .filter(Boolean);
  
    const alreadyExists = existingWords.some(
      (word) => word.toLowerCase() === cleanKeyword.toLowerCase()
    );
  
    if (alreadyExists) {
      return existingWords.join(" ");
    }
  
    return [...existingWords, cleanKeyword].join(" ");
  }