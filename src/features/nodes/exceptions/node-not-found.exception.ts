import { AppException } from 'src/shared/exceptions/app.exception';

export class NodeNotFoundException extends AppException {
  constructor() {
    super('Node not found', 404);
  }
}
