window.GAME_DATA = {
 "id": "mongodb",
 "title": {
  "ta": "DOCUMENT CITY — MongoDB Story Game",
  "en": "DOCUMENT CITY — MongoDB Story Game"
 },
 "subtitle": {
  "ta": "MongoDB query type பண்ணி தொலைஞ்ச records-ஐ கண்டுபிடிங்க!",
  "en": "Type MongoDB queries and find the lost records!"
 },
 "intro": {
  "ta": "Document City archive-ல records தொலைஞ்சிடுச்சு. நீங்க Archivist Meera. ஒவ்வொரு level-லயும் MongoDB query type பண்ணுங்க — exam-க்கும் use ஆகும்.",
  "en": "Records are lost in Document City. You are Archivist Meera. Type MongoDB queries each level — useful for your exam too."
 },
 "ending": {
  "ta": "எல்லா records-ம் கிடைச்சிடுச்சு! நீங்க MongoDB Basics Master!",
  "en": "All records found! You are a MongoDB Basics Master!"
 },
 "levels": [
  {
   "concept": "find()",
   "story": {
    "ta": "Document City archive-ல records தொலைஞ்சிடுச்சு! Archivist Meera நீங்க. முதல்ல suspects collection முழுசா பாருங்க.",
    "en": "Records are lost in Document City archive! You are Archivist Meera. First see the full suspects collection."
   },
   "task": {
    "ta": "suspects collection முழுசும் find பண்ணுங்க.",
    "en": "Find all documents in suspects."
   },
   "data": "db.suspects — { name, city, age, verified }",
   "hint": {
    "ta": "db.suspects.find()",
    "en": "db.suspects.find()"
   },
   "answer": "db.suspects.find()",
   "variants": []
  },
  {
   "concept": "find filter",
   "story": {
    "ta": "Dindigul documents மட்டும் வேணும். Filter போடுங்க!",
    "en": "Only Dindigul documents. Add a filter!"
   },
   "task": {
    "ta": "city Dindigul documents find பண்ணுங்க.",
    "en": "Find documents where city is Dindigul."
   },
   "data": "db.suspects — { name, city, age, verified }",
   "hint": {
    "ta": "db.suspects.find({ city: \"Dindigul\" })",
    "en": "db.suspects.find({ city: \"Dindigul\" })"
   },
   "answer": "db.suspects.find({ city: \"Dindigul\" })",
   "variants": [
    "db.suspects.find({city:'Dindigul'})"
   ]
  },
  {
   "concept": "$gt / $lt",
   "story": {
    "ta": "வயசு 30-க்கு மேல இருக்கவங்க documents மட்டும்.",
    "en": "Only documents with age above 30."
   },
   "task": {
    "ta": "age 30-க்கு மேல ($gt) find பண்ணுங்க.",
    "en": "Find age greater than 30 ($gt)."
   },
   "data": "db.suspects — { name, city, age, verified }",
   "hint": {
    "ta": "{ age: { $gt: 30 } }",
    "en": "{ age: { $gt: 30 } }"
   },
   "answer": "db.suspects.find({ age: { $gt: 30 } })",
   "variants": []
  },
  {
   "concept": "Projection",
   "story": {
    "ta": "பேரும் city-யும் மட்டும் காட்டுங்க, மத்த fields வேணாம்.",
    "en": "Show only name and city fields."
   },
   "task": {
    "ta": "name, city மட்டும் காட்டுங்க, _id வேணாம்.",
    "en": "Show only name and city, no _id."
   },
   "data": "db.suspects — { name, city, age, verified }",
   "hint": {
    "ta": "find({}, { name: 1, city: 1, _id: 0 }) — 1 னா காட்டு, 0 னா மறை.",
    "en": "find({}, { name: 1, city: 1, _id: 0 }) — 1 show, 0 hide."
   },
   "answer": "db.suspects.find({}, { name: 1, city: 1, _id: 0 })",
   "variants": []
  },
  {
   "concept": "sort()",
   "story": {
    "ta": "வயசு பெருசுல இருந்து சின்னதுக்கு sort பண்ணுங்க.",
    "en": "Sort by age, big to small."
   },
   "task": {
    "ta": "age -1 (பெருசுல இருந்து) sort பண்ணுங்க.",
    "en": "Sort by age -1 (big to small)."
   },
   "data": "db.suspects — { name, city, age, verified }",
   "hint": {
    "ta": "find().sort({ age: -1 }) — -1 descending, 1 ascending.",
    "en": "find().sort({ age: -1 })"
   },
   "answer": "db.suspects.find().sort({ age: -1 })",
   "variants": []
  },
  {
   "concept": "limit()",
   "story": {
    "ta": "முதல் 3 documents மட்டும் போதும், time கம்மி!",
    "en": "Only the first 3 documents, time is short!"
   },
   "task": {
    "ta": "முதல் 3 documents மட்டும் limit பண்ணுங்க.",
    "en": "Limit to the first 3 documents."
   },
   "data": "db.suspects — { name, city, age, verified }",
   "hint": {
    "ta": "find().limit(3)",
    "en": "find().limit(3)"
   },
   "answer": "db.suspects.find().limit(3)",
   "variants": []
  },
  {
   "concept": "countDocuments",
   "story": {
    "ta": "Madurai-ல எவ்வளவு documents இருக்குனு எண்ணுங்க.",
    "en": "Count documents in Madurai."
   },
   "task": {
    "ta": "city Madurai documents count பண்ணுங்க.",
    "en": "Count documents where city is Madurai."
   },
   "data": "db.suspects — { name, city, age, verified }",
   "hint": {
    "ta": "countDocuments({ city: \"Madurai\" })",
    "en": "countDocuments({ city: \"Madurai\" })"
   },
   "answer": "db.suspects.countDocuments({ city: \"Madurai\" })",
   "variants": [
    "db.suspects.countDocuments({city:'Madurai'})"
   ]
  },
  {
   "concept": "insertOne",
   "story": {
    "ta": "புது document Ravi-ஐ collection-ல சேருங்க.",
    "en": "Add new document Ravi to the collection."
   },
   "task": {
    "ta": "{ name: Ravi, city: Salem, age: 28 } insertOne பண்ணுங்க.",
    "en": "insertOne { name: Ravi, city: Salem, age: 28 }."
   },
   "data": "db.suspects — { name, city, age, verified }",
   "hint": {
    "ta": "insertOne({ name: \"Ravi\", city: \"Salem\", age: 28 })",
    "en": "insertOne({ name: \"Ravi\", city: \"Salem\", age: 28 })"
   },
   "answer": "db.suspects.insertOne({ name: \"Ravi\", city: \"Salem\", age: 28 })",
   "variants": [
    "db.suspects.insertOne({name:'Ravi',city:'Salem',age:28})"
   ]
  },
  {
   "concept": "insertMany",
   "story": {
    "ta": "ரெண்டு புது documents ஒரே வாட்டி சேர்க்கணும்.",
    "en": "Add two new documents at once."
   },
   "task": {
    "ta": "Asha Erode, Bala Karur — ரெண்டு documents insertMany பண்ணுங்க.",
    "en": "insertMany two documents: Asha Erode, Bala Karur."
   },
   "data": "db.suspects — { name, city, age, verified }",
   "hint": {
    "ta": "insertMany([ {...}, {...} ]) — array-ல ரெண்டு document.",
    "en": "insertMany([ {...}, {...} ]) — two documents in an array."
   },
   "answer": "db.suspects.insertMany([{ name: \"Asha\", city: \"Erode\" }, { name: \"Bala\", city: \"Karur\" }])",
   "variants": [
    "db.suspects.insertMany([{name:'Asha',city:'Erode'},{name:'Bala',city:'Karur'}])"
   ]
  },
  {
   "concept": "updateOne $set",
   "story": {
    "ta": "Ravi city மாறிட்டான். அவன் document மட்டும் update பண்ணுங்க.",
    "en": "Ravi changed city. Update only his document."
   },
   "task": {
    "ta": "Ravi city-ஐ Trichy ஆக்க updateOne $set பண்ணுங்க.",
    "en": "updateOne Ravi's city to Trichy with $set."
   },
   "data": "db.suspects — { name, city, age, verified }",
   "hint": {
    "ta": "updateOne({ name: \"Ravi\" }, { $set: { city: \"Trichy\" } })",
    "en": "updateOne({ name: \"Ravi\" }, { $set: { city: \"Trichy\" } })"
   },
   "answer": "db.suspects.updateOne({ name: \"Ravi\" }, { $set: { city: \"Trichy\" } })",
   "variants": [
    "db.suspects.updateOne({name:'Ravi'},{$set:{city:'Trichy'}})"
   ]
  },
  {
   "concept": "updateMany",
   "story": {
    "ta": "Salem எல்லாருக்கும் verified true ஆக்கணும்.",
    "en": "Make verified true for everyone in Salem."
   },
   "task": {
    "ta": "Salem எல்லாருக்கும் verified: true updateMany பண்ணுங்க.",
    "en": "updateMany Salem everyone to verified: true."
   },
   "data": "db.suspects — { name, city, age, verified }",
   "hint": {
    "ta": "updateMany({ city: \"Salem\" }, { $set: { verified: true } })",
    "en": "updateMany({ city: \"Salem\" }, { $set: { verified: true } })"
   },
   "answer": "db.suspects.updateMany({ city: \"Salem\" }, { $set: { verified: true } })",
   "variants": [
    "db.suspects.updateMany({city:'Salem'},{$set:{verified:true}})"
   ]
  },
  {
   "concept": "deleteOne",
   "story": {
    "ta": "தப்பான document Ravi-ஐ நீக்குங்க, ஒண்ணு மட்டும்.",
    "en": "Remove the wrong Ravi document, just one."
   },
   "task": {
    "ta": "Ravi document deleteOne பண்ணுங்க.",
    "en": "deleteOne the Ravi document."
   },
   "data": "db.suspects — { name, city, age, verified }",
   "hint": {
    "ta": "deleteOne({ name: \"Ravi\" })",
    "en": "deleteOne({ name: \"Ravi\" })"
   },
   "answer": "db.suspects.deleteOne({ name: \"Ravi\" })",
   "variants": [
    "db.suspects.deleteOne({name:'Ravi'})"
   ]
  },
  {
   "concept": "deleteMany",
   "story": {
    "ta": "Verified இல்லாத எல்லா documents-ம் நீக்கணும்.",
    "en": "Remove all unverified documents."
   },
   "task": {
    "ta": "verified: false எல்லாம் deleteMany பண்ணுங்க.",
    "en": "deleteMany all verified: false."
   },
   "data": "db.suspects — { name, city, age, verified }",
   "hint": {
    "ta": "deleteMany({ verified: false })",
    "en": "deleteMany({ verified: false })"
   },
   "answer": "db.suspects.deleteMany({ verified: false })",
   "variants": []
  },
  {
   "concept": "aggregate $match",
   "story": {
    "ta": "Aggregation ஆரம்பம்! Chennai sales மட்டும் $match பண்ணுங்க.",
    "en": "Aggregation begins! $match only Chennai sales."
   },
   "task": {
    "ta": "sales-ல city Chennai மட்டும் $match aggregate பண்ணுங்க.",
    "en": "Aggregate sales with $match city Chennai only."
   },
   "data": "db.sales — { city, amount, year }",
   "hint": {
    "ta": "aggregate([{ $match: { city: \"Chennai\" } }])",
    "en": "aggregate([{ $match: { city: \"Chennai\" } }])"
   },
   "answer": "db.sales.aggregate([{ $match: { city: \"Chennai\" } }])",
   "variants": [
    "db.sales.aggregate([{$match:{city:'Chennai'}}])"
   ]
  },
  {
   "concept": "aggregate $group",
   "story": {
    "ta": "City வாரியா மொத்த sales — $group பண்ணுங்க!",
    "en": "City-wise total sales — $group it!"
   },
   "task": {
    "ta": "city வாரியா amount total $group பண்ணுங்க. total னு பேர் வைங்க.",
    "en": "$group total amount by city. Name it total."
   },
   "data": "db.sales — { city, amount }",
   "hint": {
    "ta": "{ $group: { _id: \"$city\", total: { $sum: \"$amount\" } } }",
    "en": "{ $group: { _id: \"$city\", total: { $sum: \"$amount\" } } }"
   },
   "answer": "db.sales.aggregate([{ $group: { _id: \"$city\", total: { $sum: \"$amount\" } } }])",
   "variants": []
  },
  {
   "concept": "aggregate $sort",
   "story": {
    "ta": "எந்த city அதிகம் வித்துச்சு? Total வச்சு sort பண்ணுங்க.",
    "en": "Which city sold most? Sort by total."
   },
   "task": {
    "ta": "City total $group பண்ணி, total -1 $sort பண்ணுங்க.",
    "en": "$group city total, then $sort total -1."
   },
   "data": "db.sales — { city, amount }",
   "hint": {
    "ta": "Pipeline-ல ரெண்டு stage: $group, அப்புறம் $sort.",
    "en": "Two stages: $group, then $sort."
   },
   "answer": "db.sales.aggregate([{ $group: { _id: \"$city\", total: { $sum: \"$amount\" } } }, { $sort: { total: -1 } }])",
   "variants": []
  },
  {
   "concept": "aggregate $limit",
   "story": {
    "ta": "Top city ஒண்ணு மட்டும் போதும். $limit போடுங்க.",
    "en": "Only the top city. Add $limit."
   },
   "task": {
    "ta": "City total group + sort + top 1 மட்டும் $limit பண்ணுங்க.",
    "en": "Group city total, sort, $limit top 1 only."
   },
   "data": "db.sales — { city, amount }",
   "hint": {
    "ta": "மூணு stage: $group, $sort, $limit: 1",
    "en": "Three stages: $group, $sort, $limit: 1"
   },
   "answer": "db.sales.aggregate([{ $group: { _id: \"$city\", total: { $sum: \"$amount\" } } }, { $sort: { total: -1 } }, { $limit: 1 }])",
   "variants": []
  },
  {
   "concept": "aggregate $project",
   "story": {
    "ta": "பேரும் city-யும் மட்டும் aggregation-ல காட்டுங்க.",
    "en": "Show only name and city in aggregation."
   },
   "task": {
    "ta": "suspects-ல name, city மட்டும் $project பண்ணுங்க, _id வேணாம்.",
    "en": "$project only name and city from suspects, no _id."
   },
   "data": "db.suspects — { name, city, age, verified }",
   "hint": {
    "ta": "aggregate([{ $project: { name: 1, city: 1, _id: 0 } }])",
    "en": "aggregate([{ $project: { name: 1, city: 1, _id: 0 } }])"
   },
   "answer": "db.suspects.aggregate([{ $project: { name: 1, city: 1, _id: 0 } }])",
   "variants": []
  },
  {
   "concept": "$lookup",
   "story": {
    "ta": "Orders-ஐ customers-ஓட இணைக்க $lookup வேணும் — MongoDB-ஓட JOIN!",
    "en": "Join orders with customers using $lookup — MongoDB's JOIN!"
   },
   "task": {
    "ta": "orders-ல customers இணைங்க: from customers, localField customerId, foreignField _id, as customer.",
    "en": "Join customers into orders: from customers, localField customerId, foreignField _id, as customer."
   },
   "data": "db.orders { customerId } | db.customers { _id, name }",
   "hint": {
    "ta": "aggregate([{ $lookup: { from: \"customers\", localField: \"customerId\", foreignField: \"_id\", as: \"customer\" } }])",
    "en": "aggregate([{ $lookup: { from: \"customers\", localField: \"customerId\", foreignField: \"_id\", as: \"customer\" } }])"
   },
   "answer": "db.orders.aggregate([{ $lookup: { from: \"customers\", localField: \"customerId\", foreignField: \"_id\", as: \"customer\" } }])",
   "variants": [
    "db.orders.aggregate([{$lookup:{from:'customers',localField:'customerId',foreignField:'_id',as:'customer'}}])"
   ]
  },
  {
   "concept": "Aggregation Boss",
   "story": {
    "ta": "FINAL BOSS: 2026-ல அதிகம் வித்த city எது? Full aggregation pipeline!",
    "en": "FINAL BOSS: Which city sold most in 2026? Full aggregation pipeline!"
   },
   "task": {
    "ta": "2026 sales மட்டும் $match, city total $group, sort -1, limit 1 — full pipeline type பண்ணுங்க.",
    "en": "Full pipeline: $match 2026, $group city total, sort -1, limit 1."
   },
   "data": "db.sales — { city, amount, year }",
   "hint": {
    "ta": "4 stage: $match year, $group, $sort, $limit.",
    "en": "4 stages: $match year, $group, $sort, $limit."
   },
   "answer": "db.sales.aggregate([{ $match: { year: 2026 } }, { $group: { _id: \"$city\", total: { $sum: \"$amount\" } } }, { $sort: { total: -1 } }, { $limit: 1 }])",
   "variants": []
  }
 ]
};
