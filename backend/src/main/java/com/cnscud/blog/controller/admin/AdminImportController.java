package com.cnscud.blog.controller.admin;

import com.cnscud.blog.service.admin.AdminImportService;
import com.cnscud.blog.service.MarkdownImportService.ImportResult;
import java.util.Map;
import java.util.Set;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/import")
public class AdminImportController {
    private final AdminImportService adminImportService;

    public AdminImportController(AdminImportService adminImportService) {
        this.adminImportService = adminImportService;
    }

    @PostMapping("/markdown")
    public ImportResult importMarkdown(@RequestBody ImportRequest request) {
        return adminImportService.importMarkdown(request);
    }

    public record ImportRequest(
        String filename,
        Map<String, Object> frontmatter,
        String markdownContent,
        Set<String> existingSlugs,
        Set<String> existingTitles,
        boolean publishOnImport,
        boolean autoCreateCategories
    ) {
    }
}
