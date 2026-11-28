package com.banking.controller;

import com.banking.dto.AccountResponseDTO;
import com.banking.dto.TransferRequestDTO;
import com.banking.model.Transaction;
import com.banking.service.AccountService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
@RestController
@RequestMapping("/api/accounts")
public class AccountController {

    private final AccountService accountService;

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    @GetMapping
    public ResponseEntity<List<AccountResponseDTO>> getAccounts() {
        return ResponseEntity.ok(accountService.getAllAccounts());
    }

    @GetMapping("/transactions")
    public ResponseEntity<List<Transaction>> getTransactions() {
        return ResponseEntity.ok(accountService.getTransactionHistory());
    }

    @PostMapping("/transfer")
    public ResponseEntity <Map<String, String>> transfer(@Valid @RequestBody TransferRequestDTO request) {
        String resultMessage = accountService.transferFunds(request);
        return ResponseEntity.ok(Map.of("status", "SUCCESS", "message", resultMessage));
    }
}