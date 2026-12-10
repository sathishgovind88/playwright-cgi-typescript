// Generic function
function firstItem<T>(items: T[]): T | undefined {
  return items[0];
}

console.log(firstItem<string>(["x", "y"]), firstItem([10, 20]));

// function combine<T, T2, R>(a: T, b: T2): R|undefined {
//     return undefined;
// }
const combine = <T, T2, R>(a: T, b: T2): R | undefined => {
  return undefined;
};

//function combine2<T>(a: T) {}

const combine2 = <T>(a: T) => {};

// function combine3<T, R>(a: T): R | undefined {
//   return undefined;
// }
const combine3 = <T, R>(a: T): R | undefined => {
  return undefined;
};

// accept a digit and return its string representation but need to use generics
const digitToString = <T extends number>(digit: T): string => {
  console.log(digit);
  return digit.toString();
};

// multiple examples for digitToString
const result4 = digitToString(789);
const result5 = digitToString(123.456);
// more exampels on digitToString

// want to declare a new type which will hold a number
type MyNumber = number;
// varaible of myNumber type
const myNumber: MyNumber = 42;

const result3 = digitToString(myNumber);
