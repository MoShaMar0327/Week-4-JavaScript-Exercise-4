// TODO: Create a function that validates user input
function validateUserInput(data) {
  const errors = {}

  if (!data.username || data.username.trim() === "") {
    errors.username = "Username is required."
  } else if (data.username.trim().length < 3) {
    errors.username = "Username must be at least 3 characters long."
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors: errors
  }
}

function validatePassword(data){
  if (!data.password || data.password.trim() === "") {
    errors.password = "Password is required."
  } else if (data.password.trim().length < 3) {
    errors.password = "Password must be at least 7 characters long."
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors: errors
  }
}

validateUserInput()
validatePassword()

// TODO: Create a function that demonstrates multiple error types
function demonstrateErrorTypes() {
  const scenarios = [
    {
      label: "1. TypeError (calling a method on null)",
      run: () => {
        const user = null
        return user.name
      }
    },
    {
      label: "2. ReferenceError (accessing an undeclared variable)",
      run: () => {
        return nonExistentVariable + 10
      }
    },
    {
      label: "3. RangeError (invalid array length)",
      run: () => {
        return new Array(-5)
      }
    },
    {
      label: "4. SyntaxError (parsing malformed JSON)",
      run: () => {
        return JSON.parse("{ invalidJson: true }")
      }
    },
    {
      label: "5. URIError (decoding a malformed URI)",
      run: () => {
        return decodeURIComponent("%E0%A4%A")
      }
    }
  ]

  for (const scenario of scenarios) {
    try {
      scenario.run()
    } catch (error) {
      console.log(`--- ${scenario.label} ---`)

      if (error instanceof TypeError) {
        console.error("Caught TypeError: Check for null/undefined values or wrong data types.")
      } else if (error instanceof ReferenceError) {
        console.error("Caught ReferenceError: Ensure the variable is declared and in scope.")
      } else if (error instanceof RangeError) {
        console.error("Caught RangeError: Numeric value or length is out of allowed bounds.")
      } else if (error instanceof SyntaxError) {
        console.error("Caught SyntaxError: Code or parsed string has invalid syntax.")
      } else if (error instanceof URIError) {
        console.error("Caught URIError: Invalid characters passed to a URI function.")
      } else {
        console.error("Caught Generic Error:", error)
      }

      console.log(`Details -> [${error.name}]: ${error.message}\n`)
    }
  }
}

demonstrateErrorTypes();

// TODO: Create a collection of helper functions for string manipulation
export const capitalize = (str) => {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export const toTitleCase = (str) => {
  if (!str) return ''
  return str
    .toLowerCase()
    .split(/\s+/)
    .map((word) => capitalize(word))
    .join(' ')
}

export const toCamelCase = (str) => {
  if (!str) return ''
  return str
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase())
}

export const toKebabCase = (str) => {
  if (!str) return ''
  return str
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase()
}

export const toSnakeCase = (str) => {
  if (!str) return ''
  return str
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .replace(/[\s-]+/g, '_')
    .toLowerCase()
}

export const slugify = (str) => {
  if (!str) return ''
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') 
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '') 
    .replace(/[\s_-]+/g, '-') 
    .replace(/^-+|-+$/g, '') 
}

export const truncate = (str, maxLength = 50, suffix = '...') => {
  if (!str || str.length <= maxLength) return str || ''
  return str.slice(0, maxLength - suffix.length).trimEnd() + suffix
}

export const stripHtml = (str) => {
  if (!str) return ''
  return str.replace(/<[^>]*>?/gm, '')
}

export const normalizeWhitespace = (str) => {
  if (!str) return ''
  return str.replace(/\s+/g, ' ').trim()
}

export const maskString = (str, visibleStart = 2, visibleEnd = 2, maskChar = '*') => {
  if (!str) return ''
  if (str.length <= visibleStart + visibleEnd) return str
  const start = str.slice(0, visibleStart)
  const end = visibleEnd > 0 ? str.slice(-visibleEnd) : ''
  const maskedLength = str.length - visibleStart - visibleEnd
  return start + maskChar.repeat(maskedLength) + end
}

import { slugify, truncate, toCamelCase, maskString } from './stringHelpers.js'

console.log(slugify('Café & Crème Brûlée!')) 
console.log(truncate('This is a very long sentence.', 15))
console.log(toCamelCase('user_first-name')) 
console.log(maskString('4111222233334444', 4, 4))

// TODO: Create helper functions for array operations
export const arrayUtils = {
  unique: (arr, keyFn = (item) => item) => {
    const seen = new Set()
    return arr.filter((item) => {
      const key = keyFn(item)
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
  },

  chunk: (arr, size) => {
    if (size <= 0) throw new Error("Chunk size must be greater than 0");
    const result = [];
    for (let i = 0; i < arr.length; i += size) {
      result.push(arr.slice(i, i + size))
    }
    return result
  },

  groupBy: (arr, keyFn) => {
    return arr.reduce((acc, item) => {
      const key = typeof keyFn === "function" ? keyFn(item) : item[keyFn]
      (acc[key] = acc[key] || []).push(item)
      return acc
    }, {})
  },

  sum: (arr, keyFn = (x) => x) => {
    return arr.reduce((total, item) => total + keyFn(item), 0)
  },

  shuffle: (arr) => {
    const copy = [...arr]
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      [copy[i], copy[j]] = [copy[j], copy[i]]
    }
    return copy
  },

  difference: (arr1, arr2) => {
    const set2 = new Set(arr2)
    return arr1.filter((item) => !set2.has(item))
  }
}

const users = [
  { id: 1, role: "admin", score: 10 },
  { id: 2, role: "user", score: 20 },
  { id: 1, role: "admin", score: 10 }, 
]

const uniqueUsers = arrayUtils.unique(users, (u) => u.id)

const totalScore = arrayUtils.sum(uniqueUsers, (u) => u.score) 

const pages = arrayUtils.chunk([1, 2, 3, 4, 5], 2) 
