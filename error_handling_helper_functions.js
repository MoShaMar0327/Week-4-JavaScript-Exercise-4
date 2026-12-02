class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

function hasWhitespace(str) {
  for (const char of str) {
    if (
      char === " " ||
      char === "\t" ||
      char === "\n" ||
      char === "\r" ||
      char === "\v" ||
      char === "\f"
    ) {
      return true;
    }
  }
  return false;
}

// 1. User input validation
function isValidSimpleEmail(email) {
  if (typeof email !== "string") return false;

  const trimmed = email.trim();
  if (trimmed.length === 0 || hasWhitespace(trimmed)) return false;

  const atIndex = trimmed.indexOf("@");
  if (atIndex <= 0 || trimmed.indexOf("@", atIndex + 1) !== -1) {
    return false;
  }

  const localPart = trimmed.slice(0, atIndex);
  const domainPart = trimmed.slice(atIndex + 1);

  if (localPart.length === 0 || domainPart.length < 3) {
    return false;
  }

  const dotIndex = domainPart.indexOf(".");
  if (dotIndex <= 0 || dotIndex === domainPart.length - 1) {
    return false;
  }

  return true;
}

function validateUserInput(user) {
  if (!user || typeof user !== "object") {
    throw new TypeError("User data must be a valid object.");
  }

  if (typeof user.username !== "string" || user.username.trim().length < 3) {
    throw new ValidationError("Username must be at least 3 characters long.");
  }

  if (typeof user.age !== "number" || Number.isNaN(user.age) || user.age < 18) {
    throw new RangeError("User must be a number and at least 18 years old.");
  }

  if (!isValidSimpleEmail(user.email)) {
    throw new ValidationError("A valid email address is required.");
  }

  return true;
}

// 2. Multiple error types
function processData(input, divisor) {
  try {
    // 1. TypeError check
    if (typeof input !== "string") {
      throw new TypeError("Expected 'input' to be a string.");
    }

    // 2. SyntaxError check (via JSON.parse)
    const parsedData = JSON.parse(input);

    // 3. RangeError check
    if (typeof divisor !== "number" || divisor === 0) {
      throw new RangeError("Divisor must be a non-zero number.");
    }

    // 4. Custom ValidationError check
    if (typeof parsedData.value !== "number") {
      throw new ValidationError("JSON payload must contain a numeric 'value' property.");
    }

    const result = parsedData.value / divisor;
    console.log("Success! Calculated result:", result);
    return result;
  } catch (error) {
    if (error instanceof TypeError) {
      console.error(`[Type Error]: ${error.message}`);
    } else if (error instanceof SyntaxError) {
      console.error(`[JSON Syntax Error]: Invalid JSON string provided. (${error.message})`);
    } else if (error instanceof RangeError) {
      console.error(`[Range Error]: ${error.message}`);
    } else if (error instanceof ValidationError) {
      console.error(`[Validation Error]: ${error.message}`);
    } else {
      console.error(`[Unexpected Error]: ${error.message}`);
    }
    return null;
  } finally {
    console.log("Execution of processData completed.\n");
  }
}

// 3. String manipulation helpers
function removePunctuation(str) {
  let result = "";

  for (const char of str) {
    const isLetterOrDigit =
      (char >= "a" && char <= "z") ||
      (char >= "0" && char <= "9");
    const isAllowedSymbol =
      char === "_" || char === "-" || char === " ";

    if (isLetterOrDigit || isAllowedSymbol) {
      result += char;
    }
  }

  return result;
}

function collapseSeparators(str) {
  let result = "";
  let previousWasSeparator = false;

  for (const char of str) {
    const isSeparator =
      char === " " || char === "_" || char === "-";

    if (isSeparator) {
      if (!previousWasSeparator && result.length > 0) {
        result += "-";
        previousWasSeparator = true;
      }
    } else {
      result += char;
      previousWasSeparator = false;
    }
  }

  if (result.endsWith("-")) {
    result = result.slice(0, -1);
  }

  return result;
}

const stringHelpers = {
  capitalize(str) {
    if (typeof str !== "string" || str.length === 0) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  },

  toTitleCase(str) {
    if (typeof str !== "string") return "";
    return str
      .trim()
      .split(" ")
      .filter(function (part) {
        return part.length > 0;
      })
      .map(function (word) {
        return this.capitalize(word);
      }, this)
      .join(" ");
  },

  truncate(str, maxLength = 20) {
    if (typeof str !== "string") return "";
    if (str.length <= maxLength) return str;
    return `${str.slice(0, maxLength).trim()}...`;
  },

  slugify(str) {
    if (typeof str !== "string") return "";

    const cleaned = removePunctuation(str.toLowerCase().trim());
    return collapseSeparators(cleaned);
  },
};

// 4. Array operation helpers
const arrayHelpers = {
  getUnique(arr) {
    if (!Array.isArray(arr)) throw new TypeError("Expected an array.");
    return [...new Set(arr)];
  },

  chunk(arr, size) {
    if (!Array.isArray(arr)) throw new TypeError("Expected an array.");
    if (typeof size !== "number" || size <= 0) {
      throw new RangeError("Chunk size must be a positive number.");
    }

    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  },

  sum(arr) {
    if (!Array.isArray(arr)) throw new TypeError("Expected an array.");
    return arr.reduce(function (total, num) {
      if (typeof num !== "number" || Number.isNaN(num)) {
        throw new TypeError("All array elements must be valid numbers.");
      }
      return total + num;
    }, 0);
  },

  groupBy(arr, key) {
    if (!Array.isArray(arr)) throw new TypeError("Expected an array.");
    return arr.reduce(function (grouped, item) {
      const groupKey = item[key] ?? "undefined";
      if (!grouped[groupKey]) grouped[groupKey] = [];
      grouped[groupKey].push(item);
      return grouped;
    }, {});
  },
};

// --- Console.log() runs ---

// 1. User Input Validation
console.log(
  validateUserInput({
    username: "sipho_dev",
    age: 24,
    email: "sipho@example.com",
  })
);

for (const badUser of [
  { username: "ab", age: 24, email: "sipho@example.com" },
  { username: "sipho_dev", age: 16, email: "sipho@example.com" },
  null,
]) {
  try {
    validateUserInput(badUser);
  } catch (err) {
    console.log(err.name, "-", err.message);
  }
}

// 2. Multiple Error Types
console.log("Return value:", processData('{"value": 50}', 2));
console.log("Return value:", processData(123, 2));
console.log("Return value:", processData("{bad json}", 2));
console.log("Return value:", processData('{"value": 50}', 0));
console.log("Return value:", processData('{"count": 50}', 2));

// 3. String Manipulation Helpers
console.log(stringHelpers.capitalize("hELLO wORLD"));
console.log(stringHelpers.toTitleCase("  hello   world  "));
console.log(stringHelpers.truncate("JavaScript error handling and helpers", 18));
console.log(stringHelpers.slugify("Hello, World! 2026_v1--test?"));

// 4. Array Operation Helpers
console.log(arrayHelpers.getUnique([1, 2, 2, 3, 4, 4, 4]));
console.log(arrayHelpers.chunk(["a", "b", "c", "d", "e"], 2));
console.log(arrayHelpers.sum([10, 20, 30, 40]));

const people = [
  { name: "Thabo", role: "admin" },
  { name: "Amina", role: "user" },
  { name: "Liam", role: "admin" },
];
console.log(arrayHelpers.groupBy(people, "role"));