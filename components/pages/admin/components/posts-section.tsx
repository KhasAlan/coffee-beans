export interface Post {
  id: number;
  title: string;
  body: string;
  createdAt: Date;
  updatedAt: Date;
}

export default async function PostsSection() {
  const response = await fetch("http://localhost:3000/api/posts");
  const posts: Post[] = await response.json();

  return (
    <div >
      <h1 className="font-playfair text-4xl text-white">Posts</h1>
      <p className="mt-2 text-sm text-white/60">{posts.length} posts</p>
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <article key={post.id} className="border-2 border-white p-4">
            <h2 className="font-playfair text-2xl text-white">{post.title}</h2>
            <p className="mt-2 line-clamp-4 text-sm text-white">{post.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
