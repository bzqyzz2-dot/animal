/**
 * 应用级配置（集中管理：不要散落在各个 .vue 里写死数字和字符串）
 *
 * 原理：
 *   修改部署环境、接口地址、分页默认值时，只改这里（或 .env），避免「改一处漏十处」。
 *   Vite 会把 import.meta.env.VITE_* 在构建时替换成常量。
 *
 * 实例：
 *   上线时把 .env.production 里 VITE_API_BASE_URL 改成 https://api.xxx.com/api
 */

/**
 * 从环境变量读取字符串，若无则使用默认值
 * @param {string} key 环境变量键名
 * @param {string} defaultValue 默认值
 * @returns {string} 环境变量值或默认值
 */
function envString(key, defaultValue) {
  const v = import.meta.env[key]
  return v !== undefined && v !== '' ? v : defaultValue
}

/**
 * 从环境变量读取数字
 * @param {string} key 环境变量键名
 * @param {number} defaultValue 默认值
 * @returns {number} 环境变量值或默认值
 */
function envNumber(key, defaultValue) {
  const v = import.meta.env[key]
  if (v === undefined || v === '') return defaultValue
  const n = Number(v)
  return Number.isFinite(n) ? n : defaultValue
}

/**
 * 对外导出：整个项目只通过 `import { appConfig } from '@/config/app.config.js'` 使用
 */
export const appConfig = {
  /** 后端 API 根路径（axios baseURL）。开发时配合 Vite 代理使用 /api */
  apiBaseUrl: envString('VITE_API_BASE_URL', '/api/v1'),

  /** HTTP 请求超时（毫秒），超时 axios 会走错误分支 */
  requestTimeoutMs: envNumber('VITE_REQUEST_TIMEOUT_MS', 15000),

  /** 列表默认每页条数（与后端 PageQuery 默认可不同，以你产品为准） */
  defaultPageSize: envNumber('VITE_DEFAULT_PAGE_SIZE', 10),

  /** 分页：页码最小值（一般固定为 1，也放在配置里便于以后改规则） */
  minPage: 1,

  /** localStorage 里存登录令牌的键名（避免与其它网站冲突） */
  storageTokenKey: envString('VITE_STORAGE_TOKEN_KEY', 'strayanimals_token'),

  /** localStorage 里存用户简要信息的键名 */
  storageUserKey: envString('VITE_STORAGE_USER_KEY', 'strayanimals_user'),

  /** 路由名称常量：模板和 router 里用名字跳转，避免字符串写错 */
  routeNames: {
    home: 'Home', // 首页
    login: 'Login', // 登录页
    register: 'Register', // 注册页
    adoptionList: 'AdoptionList', // 领养列表页
    adoptionDetail: 'AdoptionDetail', // 领养详情页
    adoptionCreate: 'AdoptionCreate', // 发布领养页
    communityList: 'CommunityList', // 社区列表页
    communityDetail: 'CommunityDetail', // 社区详情页
    communityCreate: 'CommunityCreate', // 发布社区帖页
    articleList: 'ArticleList', // 文章列表页
    articleDetail: 'ArticleDetail', // 文章详情页
    articleCreate: 'ArticleCreate', // 写文章页
    alertList: 'AlertList', // 寻宠启事列表页
    alertDetail: 'AlertDetail', // 寻宠启事详情页
    alertCreate: 'AlertCreate', // 发布寻宠启事页
    cloudPetList: 'CloudPetList', // 云养宠物列表页
    cloudPetDetail: 'CloudPetDetail', // 云养宠物详情页
    myCloudPets: 'MyCloudPets', // 我的云养页
    cloudInteraction: 'CloudInteraction', // 云养互动页
    admin: 'Admin' // 后台管理页
  },

  /** 表单下拉选项（与后端字符串枚举一致，禁止在模板里散落魔法字符串） */
  formOptions: {
    // 社区帖子类型
    postTypes: [
      { value: 'RESCUE', label: '救助上报' },
      { value: 'DIARY', label: '宠物日记' },
      { value: 'EXPERIENCE', label: '经验分享' }
    ],
    // 文章栏目
    articleCategories: [
      { value: 'HOT', label: '热点' },
      { value: 'FUN', label: '趣闻' },
      { value: 'KNOWLEDGE', label: '科普' },
      { value: 'ANNOUNCEMENT', label: '公告' }
    ],
    // 寻宠类型
    alertTypes: [
      { value: 'LOST', label: '走失寻宠' },
      { value: 'FOUND', label: '捡到寻主' }
    ],
    // 领养状态
    adoptionStatuses: [
      { value: 'AVAILABLE', label: '可领养' },
      { value: 'ADOPTED', label: '已领养' },
      { value: 'CLOSED', label: '已关闭' }
    ],
    // 紧急程度
    urgency: [
      { value: 'LOW', label: '一般' },
      { value: 'NORMAL', label: '普通' },
      { value: 'HIGH', label: '紧急' }
    ],
    // 云养时长选项
    cloudDuration: [
      { value: '1', label: '1个月', months: 1 },
      { value: '3', label: '3个月', months: 3 },
      { value: '12', label: '12个月', months: 12 }
    ],
    // 云养互动动作
    cloudActions: [
      { value: 'FEED', label: '喂食' },
      { value: 'CLEAN', label: '清洁' },
      { value: 'PLAY', label: '玩耍' }
    ]
  },

  /** 图片上传：允许选择的 MIME（input accept） */
  uploadAccept: envString('VITE_UPLOAD_ACCEPT', 'image/jpeg,image/png,image/gif,image/webp'),

  /** 单张图片最大体积（字节），仅用于前端提示；真正限制以后端为准 */
  uploadMaxBytes: envNumber('VITE_UPLOAD_MAX_BYTES', 5 * 1024 * 1024),

  /** 后端约定的业务模块名（评论接口 module 参数），集中写在一处 */
  commentModules: {
    adoption: 'ADOPTION', // 领养模块
    community: 'COMMUNITY', // 社区模块
    article: 'ARTICLE', // 文章模块
    alert: 'ALERT' // 寻宠模块
  }
}
