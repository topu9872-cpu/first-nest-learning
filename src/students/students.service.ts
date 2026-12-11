import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { ApiResponse, CreateStudentDto, Student, UpdateStudentDto } from "./create-student.dto.js";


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
    findAll(): ApiResponse<Student[]> {
        return { success: true, "message": "Student retrieved successfully", data: this.students }
    }


    findOne(id: number): ApiResponse<Student> {

        const student = this.students.find(student => student.id === id)
        if (!student) {
            throw new
                NotFoundException('student not found')
        }
        return { success: true, "message": "Student retrieved successfully", data: student }
    }

    create(dto: CreateStudentDto): ApiResponse<Student> {
        const student: Student = {
            id: this.students.length + 1,
            name: dto.name,
            age: dto.age
        }


        const exists = this.students.some(
            student => student.name === dto.name
        )

        if (exists) {
            throw new ConflictException('student already exists')
        }


        this.students.push(student)
        return {
            success: true,
            message: 'Student Created successfully',
            data: student
        }
    }


    update(id: number, updateStudentDuo: UpdateStudentDto): ApiResponse<Student> {
        const student = this.students.find(student => student.id === id)
        if (!student) {

            throw new NotFoundException('Student not found')
        }

        Object.assign(student, updateStudentDuo)
        return {
            success: true,
            message: 'student updated successfully',
            data: student
        }
    }


    remove(id: number) {
        const studentIndex = this.students.findIndex(student => student.id === id)
        if (studentIndex === -1) {
            throw new NotFoundException('student not found')
        }
        this.students.splice(studentIndex, 1)
        return {
            success: true,
            message: 'Student deleted successfully'
        }
    }

}