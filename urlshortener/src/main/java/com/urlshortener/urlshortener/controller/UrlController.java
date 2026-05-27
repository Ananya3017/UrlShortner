package com.urlshortener.urlshortener.controller;

import com.urlshortener.urlshortener.service.UrlService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.Map;

@RestController
@RequiredArgsConstructor
public class UrlController {

    private final UrlService service;

    @PostMapping("/shorten")
    public ResponseEntity<?> shortenUrl(@RequestBody Map<String, String> body) {

        String originalUrl = body.get("url");

        String shortCode = service.shortenUrl(originalUrl);

        return ResponseEntity.ok(
                Map.of(
                        "shortCode", shortCode,
                        "shortUrl", "http://localhost:8080/" + shortCode,
                        "originalUrl", originalUrl
                )
        );
    }

    @GetMapping("/api/urls")
    public ResponseEntity<?> getAllUrls() {
        return ResponseEntity.ok(service.getAllUrls());
    }

    @GetMapping("/{shortCode}")
    public ResponseEntity<?> redirect(@PathVariable String shortCode) {

        String originalUrl = service.getOriginalUrl(shortCode);

        return ResponseEntity
                .status(302)
                .location(URI.create(originalUrl))
                .build();
    }
}