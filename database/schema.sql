-- 宠物领养与救助系统数据库脚本
-- 创建数据库
CREATE DATABASE IF NOT EXISTS stray_animals DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;


USE stray_animals;

-- 用户表
CREATE TABLE IF NOT EXISTS users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('user', 'editor', 'admin') DEFAULT 'user',
    status TINYINT DEFAULT 1 COMMENT '1-正常 0-禁用',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- 领养宠物表
CREATE TABLE IF NOT EXISTS adoption_pets (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    type VARCHAR(50) NOT NULL COMMENT '宠物种类',
    gender ENUM('male', 'female', 'unknown') DEFAULT 'unknown',
    age VARCHAR(50) COMMENT '年龄',
    area VARCHAR(100) NOT NULL COMMENT '地区',
    description TEXT COMMENT '描述',
    images TEXT COMMENT '图片URLs，逗号分隔',
    contact VARCHAR(100) COMMENT '联系方式',
    status ENUM('available', 'pending', 'adopted', 'offline') DEFAULT 'available',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_type (type),
    INDEX idx_area (area),
    INDEX idx_status (status),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='领养宠物表';

-- 领养申请表
CREATE TABLE IF NOT EXISTS adoption_applications (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    pet_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    applicant_name VARCHAR(50) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    family_info TEXT COMMENT '家庭情况',
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_pet_id (pet_id),
    INDEX idx_user_id (user_id),
    INDEX idx_status (status),
    FOREIGN KEY (pet_id) REFERENCES adoption_pets(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='领养申请表';

-- 云养宠物表
CREATE TABLE IF NOT EXISTS cloud_pets (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL,
    avatar VARCHAR(255) COMMENT '头像',
    story TEXT COMMENT '故事',
    status ENUM('available', 'adopted') DEFAULT 'available',
    daily_cost DECIMAL(10,2) DEFAULT 1.00 COMMENT '每日费用',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='云养宠物表';

-- 云养订单表
CREATE TABLE IF NOT EXISTS cloud_adoptions (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    pet_id BIGINT NOT NULL,
    duration INT NOT NULL COMMENT '时长(天)',
    amount DECIMAL(10,2) NOT NULL COMMENT '支付金额',
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    growth_value INT DEFAULT 0 COMMENT '成长值',
    certificate_no VARCHAR(50) COMMENT '证书编号',
    status ENUM('pending', 'paid', 'expired') DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_pet_id (pet_id),
    INDEX idx_status (status),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (pet_id) REFERENCES cloud_pets(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='云养订单表';

-- 云养互动记录表
CREATE TABLE IF NOT EXISTS cloud_interactions (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    adoption_id BIGINT NOT NULL,
    action_type ENUM('feed', 'clean', 'play') NOT NULL,
    growth_delta INT NOT NULL COMMENT '成长值增量',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_adoption_id (adoption_id),
    INDEX idx_created_at (created_at),
    FOREIGN KEY (adoption_id) REFERENCES cloud_adoptions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='云养互动记录表';

-- 云养动态表
CREATE TABLE IF NOT EXISTS cloud_dynamics (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    pet_id BIGINT NOT NULL,
    content TEXT NOT NULL,
    images TEXT COMMENT '图片URLs',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_pet_id (pet_id),
    FOREIGN KEY (pet_id) REFERENCES cloud_pets(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='云养动态表';

-- 社区帖子表
CREATE TABLE IF NOT EXISTS community_posts (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    type ENUM('rescue', 'diary', 'experience') DEFAULT 'diary' COMMENT '救助上报/宠物日记/经验分享',
    title VARCHAR(100) NOT NULL,
    content TEXT NOT NULL,
    images TEXT COMMENT '图片URLs',
    likes INT DEFAULT 0,
    favorites INT DEFAULT 0,
    status TINYINT DEFAULT 1 COMMENT '1-正常 0-下架',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_type (type),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='社区帖子表';

-- 帖子点赞记录表
CREATE TABLE IF NOT EXISTS post_likes (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    post_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uk_post_user (post_id, user_id),
    FOREIGN KEY (post_id) REFERENCES community_posts(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='帖子点赞记录表';

-- 帖子收藏记录表
CREATE TABLE IF NOT EXISTS post_favorites (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    post_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uk_post_user (post_id, user_id),
    FOREIGN KEY (post_id) REFERENCES community_posts(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='帖子收藏记录表';

-- 文章表
CREATE TABLE IF NOT EXISTS articles (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    category ENUM('hotspot', 'fun', 'science', 'notice') DEFAULT 'hotspot' COMMENT '热点/趣闻/科普/公告',
    title VARCHAR(100) NOT NULL,
    content TEXT NOT NULL,
    images TEXT COMMENT '图片URLs',
    views INT DEFAULT 0,
    status TINYINT DEFAULT 1 COMMENT '1-正常 0-下架',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_category (category),
    INDEX idx_status (status),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='文章表';

-- 寻宠启事表
CREATE TABLE IF NOT EXISTS lost_pets (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    type ENUM('lost', 'found') NOT NULL COMMENT '走失寻宠/捡到寻主',
    pet_type VARCHAR(50) COMMENT '宠物种类',
    pet_info TEXT COMMENT '宠物特征',
    location VARCHAR(200) NOT NULL COMMENT '地点',
    urgency ENUM('low', 'medium', 'high') DEFAULT 'medium' COMMENT '紧急程度',
    contact VARCHAR(100) NOT NULL COMMENT '联系方式',
    images TEXT COMMENT '图片URLs',
    status TINYINT DEFAULT 1 COMMENT '1-正常 0-下架',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_type (type),
    INDEX idx_urgency (urgency),
    INDEX idx_status (status),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='寻宠启事表';

-- 评论表
CREATE TABLE IF NOT EXISTS comments (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    target_type ENUM('adoption', 'post', 'article', 'lost') NOT NULL,
    target_id BIGINT NOT NULL,
    content TEXT NOT NULL,
    status TINYINT DEFAULT 1 COMMENT '1-正常 0-删除',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_target (target_type, target_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='评论表';

-- 系统配置表
CREATE TABLE IF NOT EXISTS system_configs (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    config_key VARCHAR(100) NOT NULL UNIQUE,
    config_value TEXT NOT NULL,
    description VARCHAR(255),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uk_config_key (config_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='系统配置表';

-- 插入默认系统配置
INSERT INTO system_configs (config_key, config_value, description) VALUES
('post_types', '["rescue","diary","experience"]', '社区帖子类型'),
('article_categories', '["hotspot","fun","science","notice"]', '文章分类'),
('interaction_points', '{"feed":20,"clean":15,"play":25}', '云养互动分值'),
('interaction_daily_limit', '3', '每日互动次数限制'),
('growth_threshold', '1000', '成长值阈值');

-- 插入默认管理员账号 (密码: admin123)
INSERT INTO users (username, password_hash, role, status) VALUES
('admin', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z9qA2Qv.C3p4Xl.j5O7WPBKS', 'admin', 1);

-- 插入示例云养宠物
INSERT INTO cloud_pets (name, avatar, story, status, daily_cost) VALUES
('小橘', '/uploads/default/cat1.jpg', '一只流浪的小橘猫，在公园被发现，性格温顺亲人', 'available', 1.00),
('大黄', '/uploads/default/dog1.jpg', '被遗弃的金毛犬，虽然经历磨难但依然信任人类', 'available', 1.50),
('小白', '/uploads/default/cat2.jpg', '在街角捡到的小白猫，需要温暖的家', 'available', 1.00);
