package com.nikamenterprises.controller;

import com.nikamenterprises.dto.ContactRequest;
import com.nikamenterprises.entity.ContactMessage;
import com.nikamenterprises.repository.ContactMessageRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/contact")
public class ContactController {

    private final ContactMessageRepository contactMessageRepository;

    public ContactController(ContactMessageRepository contactMessageRepository) {
        this.contactMessageRepository = contactMessageRepository;
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> submit(@Valid @RequestBody ContactRequest request) {
        ContactMessage msg = new ContactMessage();
        msg.setName(request.getName().trim());
        msg.setEmail(request.getEmail().trim());
        msg.setPhone(request.getPhone());
        msg.setSubject(request.getSubject().trim());
        msg.setMessage(request.getMessage().trim());
        contactMessageRepository.save(msg);

        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "message", "Thank you for contacting Nikam Enterprises! Our support team will get back to you within 24 hours."
        ));
    }
}
