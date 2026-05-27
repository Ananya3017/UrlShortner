package com.urlshortener.urlshortener.service;

import com.urlshortener.urlshortener.entity.UrlMapping;
import com.urlshortener.urlshortener.repository.UrlRepository;
import com.urlshortener.urlshortener.util.ShortUrlUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UrlService {

    private final UrlRepository repository;

    public String shortenUrl(String originalUrl) {
        if (originalUrl == null || originalUrl.trim().isEmpty()) {
            throw new IllegalArgumentException("URL cannot be empty");
        }

        String normalizedUrl = originalUrl.trim();
        if (!normalizedUrl.startsWith("http://") && !normalizedUrl.startsWith("https://")) {
            normalizedUrl = "http://" + normalizedUrl;
        }

        UrlMapping mapping = UrlMapping.builder()
                .originalUrl(normalizedUrl)
                .clickCount(0L)
                .build();

        mapping = repository.save(mapping);

        String shortCode = ShortUrlUtil.encode(mapping.getId());

        mapping.setShortCode(shortCode);

        repository.save(mapping);

        return shortCode;
    }

    public String getOriginalUrl(String shortCode) {

        UrlMapping mapping = repository.findByShortCode(shortCode)
                .orElseThrow(() -> new RuntimeException("URL not found"));

        mapping.setClickCount(mapping.getClickCount() + 1);

        repository.save(mapping);

        return mapping.getOriginalUrl();
    }

    public List<UrlMapping> getAllUrls() {
        return repository.findAll();
    }
}