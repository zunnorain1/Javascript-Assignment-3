//                    ARRAY ANSWERS

// Question 1)

// var studentNames = []

// Question 3)

 // Array = ["Ali", "Sara", "John", "Ayesha"];

// Question 4)


// Array = [10, 20, 30, 40, 50];



// Question 5)

// Array = [true, false, true, false]

// Question 6)
// Array = ["Ali", 25, true, 5.5, "Student"];
// Question 7)

// let qualifications = [ "SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
// 
// 
// document.write("<h3>Qualifications in Pakistan:</h3>");
// or (let i = 0; i < qualifications.length; i++) {
//    document.write((i + 1) + ") " + qualifications[i] + "<br>");
// 


// Question 8)

//   let students = ["Michael", "John", "Tony"];
//   let scores = [320, 230, 480];
//   let total = 500;
//   
//   for (let i = 0; i < students.length; i++) {
//     let percentage = (scores[i] / total) * 100;
//     console.log("Score of " + students[i] + " is " + scores[i] +
//                 ". Percentage: " + percentage + "%");
//   }
//   
//   console.log("--------------------------------");
//   
//   //         Question 9)
//   let colors = ["Red", "Green", "Blue"];
//   console.log("Initial Colors:", colors);
//   
//   // a) Add color at beginning
//   let colorBeg = prompt("Enter a color to add at the beginning:");
//   colors.unshift(colorBeg);
//   console.log("After adding at beginning:", colors);
//   
//   // b) Add color at end
//   let colorEnd = prompt("Enter a color to add at the end:");
//   colors.push(colorEnd);
//   console.log("After adding at end:", colors);
//   
//   // c) Add two more at beginning
//   colors.unshift("Yellow", "Orange");
//   console.log("After adding two more at beginning:", colors);
//   
//   // d) Delete first color
//   colors.shift();
//   console.log("After deleting first color:", colors);
//   
//   // e) Delete last color
//   colors.pop();
//   console.log("After deleting last color:", colors);
//   
//   // f) Add color at user index
//   let indexAdd = +prompt("At which index do you want to add a color?");
//   let newColor = prompt("Enter color to add:");
//   colors.splice(indexAdd, 0, newColor);
//   console.log("After adding at index " + indexAdd + ":", colors);
//   
//   // g) Delete user-defined number of colors at index
//   let indexDel = +prompt("At which index do you want to delete color(s)?");
//   let countDel = +prompt("How many colors do you want to delete?");
//   colors.splice(indexDel, countDel);
//   console.log("After deleting from index " + indexDel + ":", colors);
//   


//          Question 10)
//  let scores = [320, 230, 480, 120];
//  console.log("Scores of Students:", scores);
//  
//  let orderedScores = scores.slice().sort(function(a, b) {
//    return a - b;
//  });
//  console.log("Ordered Scores of Students:", orderedScores);
//  
//  console.log("--------------------------------");
//  
//  //    Question 11)
//  
//  let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
//  console.log("Cities list:", cities);
//  
//  let selectedCities = cities.slice(2, 4); 
//  console.log("Selected cities list:", selectedCities);
//  
//  console.log("--------------------------------");
//  
//  // -   Question 12)
//  
//  let arr = ["This", "is", "my", "cat"];
//  let sentence = arr.join(" ");
//  console.log("Array:", arr);
//  console.log("String:", sentence);




