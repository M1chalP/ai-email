package com.example.email.controller;

import com.example.email.dto.EmailReplyRequest;
import com.example.email.dto.EmailReplyResponse;
import com.example.email.service.EmailReplyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/replies")
public class EmailReplyController {

    private final EmailReplyService emailReplyService;

    @Autowired
    public EmailReplyController(EmailReplyService emailReplyService) {
        this.emailReplyService = emailReplyService;
    }

    @PostMapping("/generate")
    public ResponseEntity<EmailReplyResponse> generateReply(@RequestBody EmailReplyRequest request) {
        EmailReplyResponse response = emailReplyService.generateReply(request);

        if (response.isSuccess()) {
            return ResponseEntity.ok(response);
        } else {
            // This tells the Chrome extension that something went wrong
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    @GetMapping("/health")
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("Email Reply API is running!");
    }
}
