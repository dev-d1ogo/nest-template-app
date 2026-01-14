import { Controller, Get } from '@nestjs/common';
import { Auth, CurrentUser, UserPayload } from '@/features/auth/common/guards';

@Controller('auth')
export class ProfileController {

    @Get('profile')
    @Auth()
    async getProfile(@CurrentUser() user: UserPayload) {
        return {
            id: user.id,
            email: user.email,
            message: 'Profile retrieved successfully',
        };
    }

    @Get('me')
    @Auth()
    async getCurrentUser(@CurrentUser() user: UserPayload) {
        return user;
    }
}
