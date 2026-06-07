import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // 创建管理员用户
  const hashedPassword = await bcrypt.hash("123456", 10);
  const admin = await prisma.user.upsert({
    where: { email: "811948018@qq.com" },
    update: { role: "ADMIN" },
    create: {
      name: "管理员",
      email: "811948018@qq.com",
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  console.log("管理员用户:", admin.email, "- 密码: 123456");

  // 创建一篇测试文章
  const article = await prisma.article.create({
    data: {
      title: "欢迎来到我的个人网站",
      slug: "hello-world",
      content: `## 你好，世界！

这是我的**第一篇文章**。这个网站使用 Next.js 构建，支持：

- 🚀 **Markdown** 格式编写文章
- 💬 **评论互动**（登录后即可评论）
- 📦 **资源分享**（推荐好用的工具和文章）

### 技术栈

\`\`\`typescript
const stack = {
  framework: "Next.js 16",
  database: "PostgreSQL (Neon)",
  styling: "Tailwind CSS",
  auth: "JWT + Server Actions",
}
\`\`\`

### 关于我

技术爱好者，喜欢探索新事物。

> 欢迎在下方评论区留言交流！
`,
      excerpt: "这是我的第一篇文章，欢迎来访！",
      published: true,
      authorId: admin.id,
    },
  });

  console.log("文章已创建:", article.title, `(/articles/${article.slug})`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
