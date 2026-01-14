export interface TokenPayload {
    sub: string;
    email: string;
    iat?: number;
    exp?: number;
}

export interface ITokenGenerator {
    generateAccessToken(payload: TokenPayload): Promise<string>;
    generateRefreshToken(userId: string): Promise<string>;
    verifyToken(token: string): Promise<TokenPayload>;
    verifyRefreshToken(token: string): Promise<{ userId: string }>;
}
