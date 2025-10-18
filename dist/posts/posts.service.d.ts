import { Repository } from 'typeorm';
import { Post } from './entities/post.entity';
import { CreatePostDto } from './dto/post.dto';
import { User } from '../users/entities/users.entity';
export declare class PostsService {
    private readonly repo;
    constructor(repo: Repository<Post>);
    create(dto: CreatePostDto, user: User): Promise<Post>;
    findOne(id: number): Promise<Post>;
}
