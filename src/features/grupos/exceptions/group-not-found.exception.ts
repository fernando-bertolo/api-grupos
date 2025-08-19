import { AppException } from 'src/shared/exceptions/app.exception';

export class GroupNotFoundException extends AppException {
  constructor() {
    super('Group not found', 404);
  }
}
