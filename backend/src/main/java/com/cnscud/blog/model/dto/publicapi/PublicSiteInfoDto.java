package com.cnscud.blog.model.dto.publicapi;

import java.util.List;

public record PublicSiteInfoDto(
    String siteName,
    String siteDescription,
    Long aboutPostId,
    long totalVisitCount,
    String filingText,
    List<PublicNavLinkDto> customLinks,
    PublicAboutDto about
) {
}
