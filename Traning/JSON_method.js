
// const user = { name: "xyz", age: 23, address: "xyz" }
// const jsonString = JSON.stringify(user);
// console.log(jsonString );



// const jsonString = '{"name": "xyz", "age": 23, "address": "xyz"}';
// const parsed = JSON.parse(jsonString);
// console.log(parsed);




// const user = { name: "xyz", age: 23, address: "xyz" };
// const jsonString = JSON.stringify(user, ["name", "address"]);
// console.log(jsonString);


// const user = { name: "xyz", age: 23, address: "xyz" };
// const jsonString = JSON.stringify(user, ["name", "address"]);
// const parsed = JSON.parse(jsonString);
// console.log(parsed);


async function fetchData() {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await response.json();
    console.log(data);
}
fetchData();



