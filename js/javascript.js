

var programingLanguages = ['javaScript','PHP','Python'];

console.log(programingLanguages);

console.log(programingLanguages[1]);

programingLanguages.push('C++');
console.log(programingLanguages);

programingLanguages.pop();
console.log(programingLanguages);

programingLanguages.unshift('C#');
console.log(programingLanguages);

programingLanguages.shift();
console.log(programingLanguages);

programingLanguages.splice(0,2,'Ruby');
console.log(programingLanguages);

console.log(Math.random()*5);
console.log(Math.floor(Math.random()*5));




var sudents = ["John","Drin"]

var [s1,s2] = sudents;
console.log(s1);
console.log(s2);

var places = ["London","Paris","New York","Brelin"]

var [firstPlace, ,thirdPlaecs ] = places;
console.log(thirdPlaecs);

var numbers = [1,2,3,4,5,6,7,8,9,10]

var [first,second, ...rest] = numbers

console.log(first);
console.log(second);
console.log(rest);