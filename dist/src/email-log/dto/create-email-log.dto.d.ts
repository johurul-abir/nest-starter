export declare class CreateEmailLogDto {
    recipient: string;
    subject: string;
    status: 'PENDING' | 'SENT' | 'FAILED';
    errorMessage?: string;
    campaignId: string;
}
