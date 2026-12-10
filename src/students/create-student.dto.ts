import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from "class-validator";

export interface ApiResponse<T> {
  success: boolean,
  message: string,
  data: T
}

export interface Student {
  id: number;
  name: string;
  age: number;
}

export class CreateStudentDto {
  @IsString({ message: 'name must be a string' })
  @IsNotEmpty({ message: 'Name is required' })
  name: string;
  @IsInt({ message: 'age must be an integer' })
  @Min(1, { message: 'Age must be at least 1' })
  age: number;
}


export class UpdateStudentDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  declare name?: string


  @IsOptional()
  @IsInt()
  @IsNotEmpty()
  declare age?: number


}
