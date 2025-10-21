import Student from "../models/Student.js"

export function getStudents(req, res) {

    if(req.user == null){
        res.status(401).json({
            message : "Cannot find user please login and try again"
        })
        return
    }
    if(req.user.role != "admin"){
        res.status(403).json({
            message : "Only admins can view students"
        })
    }

    Student.find().then((students) => {
        res.json(students)

    })
    
}

export function createStudent(req, res) {
    // Read the data inside the request
    // create a student in the student collection
    console.log(req.body)
    const student = new Student(req.body)

    student.save().then(()=> {
        res.json({
            message : "Student created successfully"
        })
    })
}

export function deleteStudent(req, res){

    res.json({
        "message" : "Goodnight " + req.body.age
    })
}

export function updateStudent(req, res) {
    res.json({
        "message" : "See you again " + req.body.name
    })
}