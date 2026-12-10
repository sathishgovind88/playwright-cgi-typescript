function getDiscount(
  priceProduct: number,
  percent: number,
): number | String | Object {
  let value: any;

  if (percent > 0 && percent < 100) {
    value = priceProduct - (percent / priceProduct) * 100;
  } else {
    value = "Percentage is 0";
  }
  return value;
}

console.log(getDiscount(1000, 5));
console.log(getDiscount(2500, 0));

type empid = { empid: number };
type empName = { empName: String };
type empCity = { empCity: String };

type empDetails = empid & empName & empCity;

let employee: empDetails[] = [
  { empid: 201, empName: "Sathish", empCity: "Bangalore" },
  { empid: 301, empName: "Ganesh", empCity: "Chennai" },
  { empid: 401, empName: "Govind", empCity: "Hyderabad" },
];

function mergeRecords(type: empDetails[]): any {}

console.log(employee[0]?.empid);
