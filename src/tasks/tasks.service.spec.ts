import { BadRequestException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { TasksService } from './tasks.service';

describe('TasksService', () => {
  let service: TasksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TasksService],
    }).compile();

    service = module.get<TasksService>(TasksService);
  });

  it('should not allow creating a task without title', () => {
    const call = () => service.create('');
    expect(call).toThrow(BadRequestException);
    expect(call).toThrow('Title is required');
  });

  it('should create a task when title is valid', () => {
    expect(service.create('title', 'description')).toMatchObject({
      title: 'title',
      description: 'description',
    });
  });
});
