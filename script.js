const cars = [
  {
    Name: "chevrolet chevelle malibu",
    Miles_per_Gallon: 18,
    Cylinders: 8,
    Displacement: 307,
    Horsepower: 130,
    Weight_in_lbs: 3504,
    Acceleration: 12,
    Year: "1970-01-01",
    Origin: "USA",
  },
  {
    Name: "buick skylark 320",
    Miles_per_Gallon: 15,
    Cylinders: 8,
    Displacement: 350,
    Horsepower: 165,
    Weight_in_lbs: 3693,
    Acceleration: 11.5,
    Year: "1970-01-01",
    Origin: "USA",
  },
  {
    Name: "plymouth satellite",
    Miles_per_Gallon: 18,
    Cylinders: 8,
    Displacement: 318,
    Horsepower: 150,
    Weight_in_lbs: 3436,
    Acceleration: 11,
    Year: "1970-01-01",
    Origin: "USA",
  },
  {
    Name: "amc rebel sst",
    Miles_per_Gallon: 16,
    Cylinders: 8,
    Displacement: 304,
    Horsepower: 150,
    Weight_in_lbs: 3433,
    Acceleration: 12,
    Year: "1970-01-01",
    Origin: "USA",
  },
  {
    Name: "ford torino",
    Miles_per_Gallon: 17,
    Cylinders: 8,
    Displacement: 302,
    Horsepower: 140,
    Weight_in_lbs: 3449,
    Acceleration: 10.5,
    Year: "1970-01-01",
    Origin: "USA",
  },
  {
    Name: "ford galaxie 500",
    Miles_per_Gallon: 15,
    Cylinders: 8,
    Displacement: 429,
    Horsepower: 198,
    Weight_in_lbs: 4341,
    Acceleration: 10,
    Year: "1970-01-01",
    Origin: "USA",
  },
  {
    Name: "chevrolet impala",
    Miles_per_Gallon: 14,
    Cylinders: 8,
    Displacement: 454,
    Horsepower: 220,
    Weight_in_lbs: 4354,
    Acceleration: 9,
    Year: "1970-01-01",
    Origin: "USA",
  },
  {
    Name: "plymouth fury iii",
    Miles_per_Gallon: 14,
    Cylinders: 8,
    Displacement: 440,
    Horsepower: 215,
    Weight_in_lbs: 4312,
    Acceleration: 8.5,
    Year: "1970-01-01",
    Origin: "USA",
  },
  {
    Name: "pontiac catalina",
    Miles_per_Gallon: 14,
    Cylinders: 8,
    Displacement: 455,
    Horsepower: 225,
    Weight_in_lbs: 4425,
    Acceleration: 10,
    Year: "1970-01-01",
    Origin: "USA",
  },
  {
    Name: "amc ambassador dpl",
    Miles_per_Gallon: 15,
    Cylinders: 8,
    Displacement: 390,
    Horsepower: 190,
    Weight_in_lbs: 3850,
    Acceleration: 8.5,
    Year: "1970-01-01",
    Origin: "USA",
  },
  {
    Name: "citroen ds-21 pallas",
    Miles_per_Gallon: null,
    Cylinders: 4,
    Displacement: 133,
    Horsepower: 115,
    Weight_in_lbs: 3090,
    Acceleration: 17.5,
    Year: "1970-01-01",
    Origin: "Europe",
  },
];


// ===== 0 UŽDUOTIS =====
// Profanity logika funkcijoje

function censorSentence(sentence, profanities) {
  let result = sentence;

  profanities.forEach((word) => {
    result = result.replace(word, "***");
  });

  return result;
}

console.log(
  censorSentence("This car is bad", ["bad"])
);


// ===== 1 UŽDUOTIS =====
// Išrikiuoti automobilius pagal Horsepower

const sortedCars = [...cars].sort((a, b) => {
  if (a.Horsepower > b.Horsepower) {
    return 1;
  } else {
    return -1;
  }
});

console.log(sortedCars);


// ===== 2 UŽDUOTIS =====
// Surasti automobilį su didžiausia Horsepower

const strongestCar = cars.reduce((acc, curr) => {
  if (curr.Horsepower > acc.Horsepower) {
    return curr;
  } else {
    return acc;
  }
});

console.log(strongestCar);


// ===== 3 UŽDUOTIS =====
// Funkcija, kuri grąžina automobilį su didžiausia Horsepower

function getStrongestCar(carsArray) {
  const strongest = carsArray.reduce((acc, curr) => {
    if (curr.Horsepower > acc.Horsepower) {
      return curr;
    } else {
      return acc;
    }
  });

  return strongest;
}

console.log(getStrongestCar(cars));

const drinks = [
  { name: "lemonade", price: 50 },
  { name: "lime", price: 10 }
]

function fn(items) {
  items.sort((a, b) => a.price - b.price)
  return {pigiausias: items[0].name, brangiausias: items[items.length - 1].name}
}

console.log(fn(drinks))


const people = [
  {
    name: "Petras",
    age: "18"
  },
  {
    name: "Jonas",
    age: 15
  },
  {
    name: "Antanas",
    age: 20
  },
  {
    name: "Urtė",
    age: 10
  },
  {
    name: "Diana",
    age: 25
  },
  {
    name: "Ieva",
    age: 16
  }
];

console.log(people.filter(x => x.age >= 18))
console.log(people.filter(x => x.age >= 18).map(person => person.name))
console.log(people.filter(x => x.age >= 18).map(person => person.name).sort())