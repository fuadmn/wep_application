db.students.find({age : {$gt : 22}})

db.students.find({ course : "React.js"})

db.students.find({ name : {$regex : /^S/}})
db.students.find({
  age : {$in : [18, 21]}
})
db.students.find({ email : {$regex :/@dugsiye.com$/}})

db.students.find({ email : {$regex :/@dugsiye.com$/}})

db.students.find({
    course : "React.js",
    course : "Node.js"
})
db.students.find({name : {$regex : /xa/}})
