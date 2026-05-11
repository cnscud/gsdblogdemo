package com.cnscud.blog.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.cnscud.blog.mapper.AdminUserMapper;
import com.cnscud.blog.model.entity.AdminUser;
import com.cnscud.blog.security.AdminSessionUser;
import jakarta.servlet.http.HttpSession;
import java.util.Optional;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AdminAuthService {
    public static final String SESSION_KEY = "ADMIN_SESSION_USER";

    private final AdminUserMapper adminUserMapper;
    private final PasswordEncoder passwordEncoder;

    public AdminAuthService(AdminUserMapper adminUserMapper, PasswordEncoder passwordEncoder) {
        this.adminUserMapper = adminUserMapper;
        this.passwordEncoder = passwordEncoder;
    }

    public Optional<AdminSessionUser> login(String username, String password, HttpSession session) {
        AdminUser adminUser = adminUserMapper.selectOne(
            new LambdaQueryWrapper<AdminUser>().eq(AdminUser::getUsername, username)
        );

        if (adminUser == null || !passwordEncoder.matches(password, adminUser.getPasswordHash())) {
            return Optional.empty();
        }

        AdminSessionUser sessionUser = new AdminSessionUser(adminUser.getId(), adminUser.getUsername());
        session.setAttribute(SESSION_KEY, sessionUser);
        return Optional.of(sessionUser);
    }

    public Optional<AdminSessionUser> currentUser(HttpSession session) {
        Object value = session.getAttribute(SESSION_KEY);
        if (value instanceof AdminSessionUser sessionUser) {
            return Optional.of(sessionUser);
        }
        return Optional.empty();
    }

    public void logout(HttpSession session) {
        session.removeAttribute(SESSION_KEY);
        session.invalidate();
    }
}
