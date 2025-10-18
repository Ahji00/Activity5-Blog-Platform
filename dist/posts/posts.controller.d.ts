import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/post.dto';
export declare class PostsController {
    private readonly postsService;
    constructor(postsService: PostsService);
    create(dto: CreatePostDto, req: any): Promise<import("./entities/post.entity").Post>;
    findOne(id: string): Promise<import("./entities/post.entity").Post>;
}
