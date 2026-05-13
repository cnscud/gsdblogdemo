package com.cnscud.blog.controller.admin;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class AdminImportControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void shouldImportMarkdownAsDraft() throws Exception {
        mockMvc.perform(post("/api/admin/import/markdown")
                .with(user("admin"))
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "filename": "imported-note",
                      "frontmatter": {
                        "title": "导入文章",
                        "author": "admin",
                        "categories": ["MySQL"],
                        "tags": ["导入"]
                      },
                      "markdownContent": "# 导入文章",
                      "existingSlugs": [],
                      "existingTitles": [],
                      "publishOnImport": false,
                      "autoCreateCategories": true
                    }
                    """))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.successCount").value(1))
            .andExpect(jsonPath("$.payload.status").value("draft"));
    }
}
