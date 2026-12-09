import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module.js';
import { StudentsModule } from './students/students.module.js';

@Module({
  imports: [
    StudentsModule,
    UsersModule,
   
  ],

})
export class AppModule {}
