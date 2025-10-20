import {
  Controller,
  Get,
  Post,
  Body,
  Query,
  BadRequestException,
} from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';

@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post()
  create(@Body() createCommentDto: CreateCommentDto) {
    return this.commentsService.create(createCommentDto);
  }

  @Get()
  findAll(@Query() queryParams: { parentId?: string }) {
    if (queryParams.parentId) {
      try {
        return this.commentsService.getCommentsByParentId(queryParams.parentId);
      } catch (e: unknown) {
        const error = e instanceof Error ? e : new Error('Unknown error');
        throw new BadRequestException('Something bad happened', {
          cause: error,
          description: 'Some error description',
        });
      }
    }

    return this.commentsService.getTopLevelComments();
  }
}
