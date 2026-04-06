# 宠物领养与救助系统

## 项目简介

本项目是一个完整的宠物领养与救助系统，采用前后端分离架构，包含用户认证、领养管理、云养宠物、社区交流、文章管理、寻宠启事、评论系统、文件上传和后台管理等模块。

## 系统架构

```
┌─────────────────────────────────────────────────────────────┐
│                   前端 (Vue 3 + Vite)                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────┐ │
│  │   用户界面  │  │   路由管理  │  │   状态管理  │  │ ... │ │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────┘ │
└─────────────────────────────────────────────────────────────┘
                              │ API (RESTful)
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   后端 (Spring Boot 3.2)                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────┐ │
│  │   控制器    │  │   服务层    │  │   数据访问  │  │ ... │ │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────┘ │
└─────────────────────────────────────────────────────────────┘
                              │ 数据库
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   数据库 (MySQL 8+)                      │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────┐ │
│  │  用户表     │  │  领养表     │  │  文章表     │  │ ... │ │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────┘ │
└─────────────────────────────────────────────────────────────┘
                              │ 缓存
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   缓存 (Redis 6+)                        │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────┐ │
│  │  Token缓存  │  │  热点数据   │  │  会话管理   │  │ ... │ │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────┘ │
└─────────────────────────────────────────────────────────────┘
```

## 技术栈

- **前端**：Vue 3 + Vite + Pinia + Vue Router
- **后端**：Spring Boot 3.2 + MyBatis + Redis + MySQL
- **认证**：JWT（签名令牌）+ Redis 存 jti 会话（支持登出立即失效，默认 7 天）
- **文件存储**：本地存储（/uploads 目录）

## 项目结构

```
StrayAnimals/
├── backend/           # 后端项目
│   ├── src/           # 源代码
│   ├── uploads/       # 上传文件存储
│   └── pom.xml        # Maven 配置
├── frontend/          # 前端项目
│   ├── src/           # 源代码
│   ├── package.json   # npm 配置
│   └── vite.config.js # Vite 配置
└── README.md          # 项目说明
```

## 环境要求

- JDK 17+
- MySQL 8+
- Redis 6+
- Node.js 16+
- Maven 3.8+

## 开发指南

### 1. 环境要求

- JDK 17+
- MySQL 8+
- Redis 6+
- Node.js 16+
- Maven 3.8+
- Git

### 2. 项目克隆

```bash
git clone <repository-url>
cd StrayAnimals
```

### 3. 数据库配置

1. 启动 MySQL 服务
2. 创建数据库：`CREATE DATABASE strayanimals DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
3. 导入数据库表结构：执行 `backend/src/main/resources/db/schema.sql`（若已有旧库，可再执行 `schema_upgrade.sql` 并视情况手工修正数据）
4. （可选）导入演示数据：`backend/src/main/resources/db/data.sql`

### 4. 后端配置

编辑 `backend/src/main/resources/application.yml` 文件，修改数据库、Redis 与 `app.auth.jwt-secret`（生产务必改为随机长密钥）：

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/strayanimals?useUnicode=true&characterEncoding=utf8&serverTimezone=Asia/Shanghai
    username: root
    password: 123456
  data:
    redis:
      host: localhost
      port: 6379
      password: 123456
```

### 5. 启动后端服务

```bash
# 进入后端目录
cd backend

# 编译打包
mvn clean package

# 运行项目
java -jar target/strayanimals-backend-1.0.0-SNAPSHOT.jar
```

后端服务将在 **http://localhost:8081/api/v1** 启动（例如登录：`POST /api/v1/auth/login`）。

### 6. 启动前端服务

```bash
# 进入前端目录
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

前端服务将在 http://localhost:5173 启动。

### 7. 开发规范

- 遵循 Spring Boot 最佳实践，采用分层架构
- 前端采用 Vue 3 组合式 API，代码结构清晰
- 使用 ESLint 和 Prettier 进行代码格式化
- 遵循 RESTful API 设计规范
- 添加必要的单元测试和集成测试

### 8. 贡献指南

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

### 9. 代码风格

- Java: 遵循阿里巴巴Java开发手册
- Vue: 遵循Vue官方风格指南
- 命名规范：使用驼峰命名法
- 注释规范：关键代码添加必要的注释

### 10. 提交信息规范

```
feat: 新功能
fix: 修复bug
docs: 文档更新
style: 代码格式调整
refactor: 代码重构
test: 测试相关
chore: 构建过程或辅助工具的变动
```

### 3. 启动后端服务

```bash
# 进入后端目录
cd backend

# 编译打包
mvn clean package

# 运行项目
java -jar target/strayanimals-backend-1.0.0-SNAPSHOT.jar
```

后端服务将在 **http://localhost:8081/api/v1** 启动（例如登录：`POST /api/v1/auth/login`）。

### 4. 启动前端服务

```bash
# 进入前端目录
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

前端服务将在 http://localhost:5173 启动。

## 核心功能

### 1. 用户认证
- 注册：用户名、密码（加密存储）、自动登录返回 token
- 登录：验证用户名密码，生成 token 存入 Redis（过期时间 7 天）
- 登出：从 Redis 删除 token
- 角色：普通用户、编辑、管理员（权限分离）

### 2. 领养管理
- 发布领养信息：种类、性别、年龄、地区、描述、图片（多图）
- 领养列表：支持按种类、地区、状态筛选，分页
- 领养详情：展示宠物信息、发布者联系方式（需登录可见）
- 更新领养信息：仅发布者可编辑或下架
- 领养申请：用户提交申请（姓名、电话、家庭情况），管理员审核

### 3. 云养宠物
- 云养动物列表：展示可云养的流浪动物（名称、照片、故事）
- 申请云养：选择时长（月/季/年），支付捐赠金额（模拟支付）
- 云养成功后：生成云养证书，记录成长值初始为 0
- 每日互动：用户可对云养宠物进行喂食、清洁、玩耍（每种动作每天限 3 次），每次增加成长值 10~30 不等
- 成长值达标（如 1000 分）后解锁“申请真实领养”按钮，可提交领养申请
- 管理员可发布云养动物的动态（图文）

### 4. 社区交流
- 帖子类型：救助上报、宠物日记、经验分享
- 发布帖子：标题、内容、图片（可选）
- 帖子列表：按类型筛选、按时间排序
- 帖子详情：展示内容及评论列表
- 编辑/删除自己的帖子
- 点赞、收藏功能

### 5. 文章管理（仅编辑/管理员）
- 文章分类：热点、趣闻、科普、公告
- 发布/编辑/删除文章
- 文章列表、详情页（所有用户可见）

### 6. 寻宠启事
- 启事类型：走失寻宠 / 捡到寻主
- 发布启事：宠物特征、丢失/捡到地点、紧急程度、联系人、图片
- 列表支持按类型、地区、紧急程度筛选
- 详情页可查看评论（线索）
- 发布者可编辑/下架

### 7. 评论系统
- 对领养信息、社区帖子、文章、寻宠启事均可评论
- 评论需登录，支持敏感词过滤（模拟）

### 8. 文件上传
- 支持图片上传（jpg/png/webp，最大 5MB）
- 返回图片 URL

### 9. 后台管理（仅管理员）
- 用户管理：查看用户列表，修改角色（普通用户/编辑/管理员）
- 系统配置：配置社区帖子类型、文章分类、云养宠物互动动作分值等

## API 接口（前缀 `/api/v1`）

### 认证
- POST /api/v1/auth/register - 注册
- POST /api/v1/auth/login - 登录
- POST /api/v1/auth/logout - 登出

### 领养
- GET /api/v1/adoptions - 领养列表（分页：`page`+`pageSize` 或 `limit`+`offset`）
- GET /api/v1/adoptions/{id} - 领养详情（未登录不返回 `contactPhone`）
- POST /api/v1/adoptions - 发布领养信息
- PUT /api/v1/adoptions/{id} - 更新领养信息
- DELETE /api/v1/adoptions/{id} - 删除领养信息
- POST /api/v1/adoptions/{id}/apply - 提交领养申请

### 云养
- GET /api/v1/cloud-pets - 云养宠物列表
- GET /api/v1/cloud-pets/{id} - 云养宠物详情
- POST /api/v1/cloud-pets/{id}/adopt - 申请云养（生成待支付订单）
- POST /api/v1/pay/callback - 模拟支付（Body: `{"adoptionId":1}`）
- GET /api/v1/cloud-pets/my - 我的云养列表
- POST /api/v1/cloud-pets/interaction/{adoptionId} - 云养互动
- GET /api/v1/cloud-pets/{petId}/dynamics - 宠物动态
- 兼容别名：GET `/api/v1/my-cloud-pets`、POST `/api/v1/cloud-interaction/{adoptionId}`、GET `/api/v1/cloud-dynamics/{petId}`

### 社区
- GET /api/v1/community/posts 或 GET /api/v1/posts - 帖子列表
- GET /api/v1/community/posts/{id} - 帖子详情
- POST /api/v1/community/posts - 发布帖子
- PUT /api/v1/community/posts/{id} - 更新帖子
- DELETE /api/v1/community/posts/{id} - 删除帖子
- POST /api/v1/community/posts/{id}/like - 点赞
- POST /api/v1/community/posts/{id}/favorite - 收藏

### 文章
- GET /api/v1/articles - 文章列表
- GET /api/v1/articles/{id} - 文章详情
- POST /api/v1/articles - 发布文章（需编辑/管理员权限）
- PUT /api/v1/articles/{id} - 更新文章（需编辑/管理员权限）
- DELETE /api/v1/articles/{id} - 删除文章（需编辑/管理员权限）

### 寻宠启事
- GET /api/v1/alerts 或 GET /api/v1/lost-pets - 列表
- GET /api/v1/alerts/{id} - 详情
- POST /api/v1/alerts - 发布启事
- PUT /api/v1/alerts/{id} - 更新启事
- DELETE /api/v1/alerts/{id} - 删除启事

### 评论
- GET /api/v1/comments?module=&target_id= 或 `target_type`+`targetId`
- POST /api/v1/comments - 发布评论
- DELETE /api/v1/comments/{id} - 删除评论（作者或管理员）

### 文件上传
- POST /api/v1/files/upload 或 POST /api/v1/upload/image

### 后台管理
- GET /api/v1/admin/users - 用户列表（仅管理员）
- PUT /api/v1/admin/users/{id}?role=&status= - 角色与 ENABLED/DISABLED（仅管理员）
- GET /api/v1/admin/configs - 系统配置（system_config 表）
- PUT /api/v1/admin/configs - 更新配置（JSON Map）
- POST /api/v1/admin/cloud-dynamics - 发布云养动态（仅管理员）

### 演示账号（执行 data.sql 后）
- admin / 123456（管理员）
- editor / 123456（编辑）
- user / 123456（普通用户）

## 注意事项

1. 本项目使用 Redis 缓存 token 和热点数据，请确保 Redis 服务正常运行
2. 图片上传存储在 `backend/uploads` 目录，需确保该目录存在且有写入权限
3. 项目使用 JWT + Redis 会话，token 默认有效期为 7 天
4. 云养宠物的支付功能为模拟实现，直接返回成功
5. 敏感词过滤功能为模拟实现，实际项目中可根据需求扩展
6. 生产环境请配置HTTPS
7. 定期备份数据库和Redis数据
8. 监控系统运行状态，及时处理异常

## 部署指南

### 1. 生产环境部署

#### Docker部署

```bash
# 构建Docker镜像
docker build -t strayanimals-backend:latest ./backend
docker build -t strayanimals-frontend:latest ./frontend

# 运行后端服务
docker run -d \
  --name strayanimals-backend \
  -p 8081:8081 \
  -e SPRING_DATASOURCE_URL=jdbc:mysql://mysql:3306/strayanimals \
  -e SPRING_DATASOURCE_USERNAME=prod_user \
  -e SPRING_DATASOURCE_PASSWORD=prod_password \
  -e SPRING_DATA_REDIS_HOST=redis \
  -e APP_AUTH_JWT_SECRET=your-secret-key \
  strayanimals-backend:latest

# 运行前端服务
docker run -d \
  --name strayanimals-frontend \
  -p 80:80 \
  -e VITE_API_BASE_URL=http://localhost:8081/api/v1 \
  strayanimals-frontend:latest
```

#### Nginx反向代理配置

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5173;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location /api/v1 {
        proxy_pass http://localhost:8081;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # 静态资源缓存
    location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
        expires 30d;
        add_header Cache-Control "public, no-transform";
    }
}
```

### 2. 监控和日志

- 使用ELK Stack进行日志收集和分析
- 使用Prometheus和Grafana进行系统监控
- 配置定期健康检查

### 3. 备份策略

- 每日自动备份数据库
- 每周备份Redis数据
- 定期备份上传文件

## 项目维护

- 代码遵循 Spring Boot 最佳实践，采用分层架构
- 数据库设计合理，包含所有必要的表结构
- 接口设计符合 RESTful 规范
- 前端采用 Vue 3 组合式 API，代码结构清晰
- 使用Git进行版本控制，遵循分支管理策略
- 定期进行代码审查和性能优化

## 贡献者

感谢所有为项目做出贡献的开发者！

## 许可证

本项目采用MIT许可证。

## 联系我们

如有任何问题或建议，请联系项目维护人员。
