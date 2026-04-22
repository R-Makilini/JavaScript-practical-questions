//Q1
let emptyarray=[];

//Q2
let number=[1,2,3,4,5,6,7,8,9,10];

//Q3
console.log(number.length);

//Q4
let firstitem=number(0);
let lastitem=number[number.length-1];
let middleitem=numbers[Math.floor(numbers.length / 2)];
console.log(firstitem);
console.log(lastitem);
console.log(middleitem);

//Q5
let mixedDataTypes=["world" , 10, true ,null, [20,30,40], {firstname:"shara"}];
console.log(mixedDataTypes.length);

//Q6
let itcompanies=["Facebook", "Google", "Microsoft", "Apple", "IBM", "Oracle" , "Amazon"];
//Q7
console.log(itcompanies);
//Q8
console.log(itcompanies.length);
//Q9
let firstCompany = itCompanies[0];
let middleCompany = itCompanies[Math.floor(itCompanies.length / 2)];
let lastCompany = itCompanies[itCompanies.length - 1];
console.log(firstCompany);
console.log(middleCompany);
console.log(lastCompany);
//Q10
itCompanies.forEach(company => {
  console.log(company);
  });