
const { MongoClient } = require("mongodb");

const url = "mongodb+srv://Tanay:Tanay01205@cluster0.gcidpur.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";


const client = new MongoClient(url);

const dbname = "demo"

async function main() {
    try {
        await client.connect();
        console.log("Database Connected Successfully...");
        const db = client.db(dbname);
        //Making Collection in Database ..........
        const student = db.collection("studnet");



        // Inserting one data in collection using insertOne() Method
        // await student.insertOne({ name: "Ajay", Department: "MCA Full Stack Development", email: "ajay@gmail.com" });

        // Inserting many data in collection using insertMany() Method
        // await student.insertMany([{ name: "Vjay", Depatment: "MCA Cloud Computing", email: "vijay@gmail.com" },
        // { name: "Harsh", Depatment: "MCA Cyber Security", email: "harsh@gmail.com" }])
        // console.log("Data Inserted Successfully...");


        //Reading all document for collection using find() Method
        // const result = await student.find({name: "Admin"}).toArray();
        // console.log(result);

        //Updating Specific Data using Set() Method
        // await student.updateOne({ name: "Admin" }, { $set: { Department: "AI ML" } });
        // console.log("Data Updated");

        //Updating Many Data using Set() Method
        // await student.updateMany({Department: "MCA Full Stack Development"}, {$set:{Department: "MCA Full Stack Development with AI"}});
        // console.log("Data Updateded");


        //Delete One Specific Data using deleteOne() Method

        // await student.deleteOne({Department: "MCA Full Stack Development with AI"});
        // console.log("Data Deleted");



        //Operator

        //1 eq -> equal to
        //2 ne -> not equal to
        //3 gt -> greater than
        //4 gte -> greater than or equal to
        //5 lt ->  less than
        //6 lte -> less than or equal to
        //7 $in -> use for bascically checking if any value or group of value is present in array or not  
        //8 $ein -> 
        //9 $and -> It's Use basically to check validatin of multiple conditions. Condition will be passed inside an array
        //10 $or -> It's Used When Either Condition One True Or Condition Second is True for both case it will give us result
        //11 $not -> if we have to negttive an statement or condition for that we have to use nor operator  
        //12 $exists -> when we have to check if any field is exsits or not
        //13 $type -> when we have to check type of any speific field at that time have to use $type  method
        //14 $all -> This  operator selects the documents where the value of a field matches all specified values.
        //15  $size This  operator matches any array with the number of elements specified by the argument.
        //Syntax -> collectionname.find({money{$type:"int"}})
        // data type we can use in $type method-> bool,string,array,object

        // const result = await student.find({Department:{$in:["MCA Full Stack Development with AI", "MCA Cloud Computing"]}}).toArray();
        // console.log(result);

        //const result = await.student.find({$and:[{age:{$gt:25}},{name:{$eq :"Ajay"}}]);
        //console.log(result);

        // const result = await student.find({religion:{$exists:true}}).toArray();
        // console.log(` Result is : ${result}`);
        



        const result = await student.find({Department:{$in:["MCA Full Stack Development", "MCA Cloud Computing"]}}).toArray();
        console.log(result);


    } catch (error) {
        console.log("There is Some Error While Connecting To Database", error);

    } finally {
        await client.close();
    }
}

main();


