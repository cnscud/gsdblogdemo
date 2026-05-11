insert into admin_user (username, password_hash, created_at, updated_at)
select 'admin', '$2a$10$DOWSDXJ0vwdM7rM3m0bQ5uY4w2D2gMerOExgkt1PyfuzMdudHfX2K', now(), now()
where not exists (
    select 1 from admin_user where username = 'admin'
);

insert into site_config (site_name, site_description, about_post_id, custom_links_json, created_at, updated_at)
select '数据库版本博客', '个人博客后台基础配置', null, '[]', now(), now()
where not exists (
    select 1 from site_config where id = 1
);
