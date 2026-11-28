package com.banking.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "accounts")
public class Account {
    @Id
    private Long id;
    private String customerName;
    private Double balance;
    private String internalPin; // Sensitive field hidden from DTOs

    public Account() {}

    public Account(Long id, String customerName, Double balance, String internalPin) {
        this.id = id;
        this.customerName = customerName;
        this.balance = balance;
        this.internalPin = internalPin;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
    public Double getBalance() { return balance; }
    public void setBalance(Double balance) { this.balance = balance; }
    public String getInternalPin() { return internalPin; }
    public void setInternalPin(String internalPin) { this.internalPin = internalPin; }
}