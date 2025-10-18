import { Repository } from 'typeorm';
import { Comment } from './entities/comment.entity';
import { CreateCommentDto } from './dto/comment.dto';
import { User } from '../users/entities/users.entity';
import { Post } from '../posts/entities/post.entity';
export declare class CommentsService {
    private repo;
    constructor(repo: Repository<Comment>);
    create(createCommentDto: CreateCommentDto, user: User, post: Post): Promise<Comment>;
    findOne(id: number): Promise<Comment>;
}
