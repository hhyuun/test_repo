package com.example.api;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.Map;

@RestController
public class HelloController {

    @GetMapping("/api/hello")
    public Map<String, Object> hello() {
        return Map.of(
                "message", "Hello from Spring Boot Backend",
                "serverTime", Instant.now().toString()
        );
    }

    @GetMapping("/api/status")
    public Map<String, Object> status() {
        return Map.of(
                "status", "OK",
                "description", "Simple demo backend with actuator & REST API"
        );
    }
}
