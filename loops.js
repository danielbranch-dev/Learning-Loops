/*Learn loops the inefficient way*/

let x = 0;
console.log(x++);
console.log(x++);
console.log(x++);
console.log(x++);
console.log(x++);
console.log(x++);

/*Learn loops the efficient way using a "for" loop*/

/*The structure of a for loop is starting with "for", (initialize a variable, conditional statement, final expression) { execute the function } */

for (let i = 0; i <= 10; i++)  {
console.log(i);
}

// Results in 0,1,2,3,4,5,6,7,8,9,10 //

/*for of Loop*/
/*The for of loop, only loops an object if it is iterable. Numbers are not iterable */

let array = ["cats", "dogs", "horses", "birds",];
for (let i of array) {
     console.log(i);

};

// Output
cats
dogs
horses
birds





