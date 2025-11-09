
郑州兆晖暖通设备有限公司 — Vue3 前端部署包（前端仅）

结构说明:
- package.json, vite.config.ts, tsconfig.json
- src/ (包括 components, views, router, api, types)
- public/images/pumps/ (放置所有产品图片；占位图已填，替换为真实图片即可)
- README: 运行与部署步骤

本地开发:
1. cd frontend_root_directory (解压后目录)
2. npm install
3. npm run dev
4. 打开 http://localhost:3000

生成生产构建:
1. npm run build
2. dist/ 目录将被生成，上传 dist 到服务器的静态目录（如 /var/www/zhengzhou_vue3_site/dist）
3. 将 public/images 下的 images 文件夹上传到 /var/www/zhengzhou_vue3_site/public/images

Nginx (静态托管) 示例配置:
server {
    listen 80;
    server_name pump.zhaohui.com;
    return 301 https://$host$request_uri;
}
server {
    listen 443 ssl;
    server_name pump.zhaohui.com;
    ssl_certificate /etc/nginx/ssl/pump.zhaohui.com.crt;
    ssl_certificate_key /etc/nginx/ssl/pump.zhaohui.com.key;
    root /var/www/zhengzhou_vue3_site/dist;
    index index.html;
    location / {
        try_files $uri $uri/ /index.html;
    }
    location /images/ {
        alias /var/www/zhengzhou_vue3_site/public/images/;
        expires 30d;
    }
}
