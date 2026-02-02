import { BadRequestException, Injectable } from '@nestjs/common';

@Injectable()
export class TasksService {
  create(
    title: string,
    description?: string,
  ): { title: string; description?: string } {
    if (!title.trim()) {
      throw new BadRequestException('Title is required');
    }

    return { title, description };
  }
}
