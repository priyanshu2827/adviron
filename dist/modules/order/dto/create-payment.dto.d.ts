export declare class CreatePaymentDto {
    school_id: string;
    trustee_id: string;
    student_info: {
        name: string;
        id: string;
        email: string;
    };
    order_amount: number;
    gateway_name: string;
}
