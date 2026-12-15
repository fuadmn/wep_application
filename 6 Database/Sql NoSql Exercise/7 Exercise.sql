db.Exercise.insertOne({})

db.Exercise.insertOne({
  name : "warsame",
  email : "warsame@gmail.com",
  age : 18,
  course : ["HTML","CSS","JAVASCRIPT","REACT.JS","SQL","NOSQL"]
})

db.Exercise.find({})

db.students.updateOne(
  { email : 'ali@gail.com'},
   {$set : {email : 'cumar@gail.com'}}
)

db.students.deleteOne(
  { email : 'cumar@gail.com'},
)

db.students.insertOne({
  name: "Xasan Ali Cumar",
  age : 25,
  email: "xasan@gmail.com",
  address: {
           county: "Somalia",
           district: "Hol/Wadaag",
           streer : 'Bar ubax'
  }
})
