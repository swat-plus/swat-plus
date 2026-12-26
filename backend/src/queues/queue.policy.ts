import { Policy } from '@nestjs/authorization';
import { UserEntity } from '../users/user.entity.js';

@Policy()
export class QueuePolicy {
  manage(user: UserEntity | null) {
    return (
      user?.role === 'tutor' ||
      user?.role === 'lector' ||
      user?.role === 'coordinator' ||
      user?.role === 'admin'
    );
  }
  manageOwnTickets(user: UserEntity | null) {
    return (
      user?.role === 'tutor' ||
      user?.role === 'student' ||
      user?.role === 'lector' ||
      user?.role === 'coordinator' ||
      user?.role === 'admin'
    );
  }
}
