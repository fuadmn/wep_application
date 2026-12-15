

db.students.insertOne({
  name : "Daauud",
  email : "Daauud@gmail.com",
  points : 20,
  course : ["React","css","html"]
})
db.students.updateOne( 
  {name : "Daauud"},
  {$set : { email : "ali@gmail.com",}}
)
db.students.updateOne( 
  {name : "Daauud"},
  {$push : {course : "Tailwind"}}
)

db.students.updateOne( 
  {name : "Daauud"},
  {$pull : {course : "css"}}
)

db.students.updateOne( 
  {name: "Daauud"},
    {
      $set : {name: "Yuunis"},
      $inc : {points : 50},
      $push : {course : "Node.js"}
    }
)
