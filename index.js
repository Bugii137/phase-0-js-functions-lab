// 1.Tax calculation 
function calculateTax(amount) {
    let tax = amount * (0.10)
    return tax;
}
let finalTax = calculateTax(1000);
console.log(finalTax);

// 2.Uppercase Convertion
function convertToUpperCase(text) {
    let convert = text.toUpperCase()
    return convert;
}
let results = convertToUpperCase("future-ready tech skilling")
console.log(results)

// 3. maximum
function findMaximum(num1,num2) {
    if(num1 > num2){
        return num1
    } else {
        return num2
    }
}
let max = findMaximum(34,78)
console.log(max)

// 4. palindrome
function isPalindrome(word) {
    let reverseWord = word.split('').reverse().join('');

        return word === reverseWord;
}

let value1 = isPalindrome("madam")
let value2 = isPalindrome("LORRY")

console.log(value1)
console.log(value2)

   /* if (word === reverseWord) {
        return true;
    } else {
        return false;
    }

}
let text1 = isPalindrome("madam")
let text2 = isPalindrome("LORRY")

console.log(text1)
console.log(text2) */


// 5. discountprice


function calculateDiscountedPrice(originalPrice, discountPercentage) {

    let discountAmount = originalPrice * (discountPercentage / 100);

    let discountedPrice = originalPrice - discountAmount;
    return discountedPrice;
}

let finalPrice = calculateDiscountedPrice(1000, 20);
console.log(finalPrice);
