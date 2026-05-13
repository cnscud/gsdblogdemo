package com.cnscud.blog.service.admin;

import com.cnscud.blog.controller.admin.AdminImportController.ImportRequest;
import com.cnscud.blog.service.MarkdownImportService;
import com.cnscud.blog.service.MarkdownImportService.ImportResult;
import java.util.HashSet;
import org.springframework.stereotype.Service;

@Service
public class AdminImportService {
    private final MarkdownImportService markdownImportService;

    public AdminImportService(MarkdownImportService markdownImportService) {
        this.markdownImportService = markdownImportService;
    }

    public ImportResult importMarkdown(ImportRequest request) {
        return markdownImportService.importMarkdown(
            request.filename(),
            request.frontmatter(),
            request.markdownContent(),
            new HashSet<>(request.existingSlugs()),
            new HashSet<>(request.existingTitles()),
            request.publishOnImport(),
            request.autoCreateCategories()
        );
    }
}
