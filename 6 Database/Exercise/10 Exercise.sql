dbdb.students.aggregate([
  // Step 1: Flatten the courses array
  { $unwind: "$courses" },

  { $match: { "courses.score": { $gt: 85 } } },

  {
    $group: {
      _id: "$courses.title",
      totalHighScorers: { $sum: 1 },
      avgScore: { $avg: "$courses.score" }
    }
  },

  {
    $project: {
      course: "$_id",
      totalHighScorers: 1,
      avgScore: { $round: ["$avgScore", 1] },
      _id: 0
    }
  },

  { $sort: { totalHighScorers: -1 } }
]);




.students.aggregate([ 
  {$unwind : "$courses"},
  {$match: { "courses.score": { $gt: 85 } }},
  {$group : {_id : "$courses.title", total : {$sum : 1 }}},
  {$project: {_id: 0, courses: "$_id", total: 1}},
  {$sort : { total : -1 }}
])
