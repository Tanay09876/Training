

// const calculateSimpleInterest = require('./calculateSimpleInterest');
// const calculateTotalAmount = require('./calculateTotalAmount');


// const principal = 1000;
// const rate = 5;
// const time = 2;

// const interest = calculateSimpleInterest(principal, rate, time);
// const total = calculateTotalAmount(principal, rate, time);


// console.log("Simple Interest:", interest);
// console.log("Total Amount:", total);



// File method in node js to create, update, read, and delete file.
const fs = require('fs');
// Create a file using writeFile method
// fs.writeFile("Demo.txt", "This file is created by usning node js",(err)=>{
//     if(err) throw err;
//     console.log("File Created.....");
// });

// Read file using readFile method
// fs.readFile("Demo.txt","utf-8",( err, data)=>{
//     if(err) throw err;
//     console.log(data); 
// })

// Update a file using appendFile method
// fs.appendFile("Demo.txt",".Hello welcome to node js",(err)=>{
//     if(err) throw err;
//     console.log("File Updated....");
// })

// Delete a file using unlinl method
 fs.unlink("Demo.txt",(err)=>{ 
    if(err) throw err;
    console.log("File Deleted...");
})

