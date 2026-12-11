import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post } from "@nestjs/common";
import { StudentsService } from "./students.service.js";
import { CreateStudentDto, UpdateStudentDto } from "./create-student.dto.js";


@Controller('students')
export class StudentsController {
    constructor(
        private readonly studentsService: StudentsService,
    ) { }

    @Get()
    findAll() {
        return this.studentsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.studentsService.findOne(id)
    }


    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateStudentDuo: UpdateStudentDto
    ) {
        return this.studentsService.update(id, updateStudentDuo)
    }

    @Post()
    create(@Body() body: CreateStudentDto) {
        return this.studentsService.create(body)
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.studentsService.remove(id)
    }

}