interface JobData {
    id: Number;
    mailFrom: string;
    mailTo: string;
    subject: string;
    text: string;
}
export declare const sendMail: (data: JobData) => Promise<{
    message: string;
    data?: never;
} | {
    data: string;
    message?: never;
}>;
export {};
//# sourceMappingURL=mail-service.d.ts.map