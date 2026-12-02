// Adapted from shell commands for noninteractive mongosh.
const db = connect('mongodb://127.0.0.1:27017/campus_practice_' + Date.now());
print('Database: ' + db.getName());
printjson(db.students.insertMany([
{ name: 'Asha', dept: 'CSE', city: 'Bengaluru', marks: 88, attendance: 92 },
{ name: 'Bala', dept: 'CSE', city: 'Mysuru',     marks: 74, attendance: 85 },
{ name: 'Chitra', dept: 'ECE', city: 'Bengaluru', marks: 91, attendance: 95 },
{ name: 'Dev',   dept: 'ECE', city: 'Hubballi', marks: 67, attendance: 78 },
{ name: 'Esha', dept: 'MBA', city: 'Bengaluru', marks: 82, attendance: 90 },
{ name: 'Farhan', dept: 'MBA', city: 'Mysuru',   marks: 59, attendance: 70 }
]));
printjson(db.students.find({}, { name: 1, marks: 1, _id: 0 }).toArray());
printjson(db.students.find().sort({ marks: -1 }).limit(3).toArray());
printjson(db.students.find().sort({ name: 1 }).skip(2).limit(2).toArray());
printjson(db.students.countDocuments({ dept: 'CSE' }));
printjson(db.students.distinct('city'));
printjson(db.students.aggregate([
{ $group: { _id: '$dept', total: { $sum: 1 } } }
]).toArray());
printjson(db.students.aggregate([
{ $group: { _id: '$dept', avgMarks: { $avg: '$marks' } } },
{ $sort: { avgMarks: -1 } }
]).toArray());
printjson(db.students.aggregate([
{ $match: { city: 'Bengaluru' } },
{ $group: { _id: '$dept', avgMarks: { $avg: '$marks' } } }
]).toArray());
printjson(db.students.aggregate([
{ $group: {
_id: '$dept',
best: { $max: '$marks' },
worst: { $min: '$marks' },
avg: { $avg: '$marks' }
} },
{ $project: { _id: 0, dept: '$_id', best: 1, worst: 1, avg: 1 } }
]).toArray());
