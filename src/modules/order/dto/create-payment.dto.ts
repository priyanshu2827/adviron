import { IsNotEmpty, IsNumber, IsString, IsObject } from 'class-validator';

export class CreatePaymentDto {
  @IsNotEmpty()
  @IsString()
  school_id: string;

  @IsNotEmpty()
  @IsString()
  trustee_id: string;

  @IsNotEmpty()
  @IsObject()
  student_info: {
    name: string;
    id: string;
    email: string;
  };

  @IsNotEmpty()
  @IsNumber()
  order_amount: number;

  @IsNotEmpty()
  @IsString()
  gateway_name: string;
}