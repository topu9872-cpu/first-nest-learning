import { Injectable, NotFoundException } from "@nestjs/common";


@Injectable()
export class StudentsService {
    private students = [
        {
            id: 1,
            name: 'hasan',
            age: 22
        },
        {
            id: 2,
            name: 'Rahim',
            age: 23,
        }
    ]
    findAll() {
        return this.students
    }
    findOne(id: number) {

        const student = this.students.find(student => student.id === id)
        if (!student) {
            throw new
                NotFoundException('student not found')
        }
        return student
    }

}