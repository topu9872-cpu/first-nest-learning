import { Body, Controller, Get, Param, ParseIntPipe, Post } from "@nestjs/common";
import { StudentsService } from "./students.service.js";
import { CreateStudentDto } from "./create-student.dto.js";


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
findOne(@Param('id',ParseIntPipe)id:number){
    return this.studentsService.findOne(id)
}


   @Post()
   create(@Body() body:CreateStudentDto){
    return{ 
        data:body,
        message:'Student created successfully!'
    }
   }

}