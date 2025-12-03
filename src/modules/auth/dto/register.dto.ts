import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class Register {
  @IsEmail()
  @IsNotEmpty()
  email: string

  @IsString()
  @MinLength(5)
  @MaxLength(12)
  @IsNotEmpty()
  password: string
}
