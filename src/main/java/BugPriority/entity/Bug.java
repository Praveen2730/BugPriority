package BugPriority.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "bugs")
public class Bug {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    @NotBlank(message = "Title is required")
    @Size(max = 255)
    private String title;

    @NotBlank(message = "Description is required")
    @Size(max = 2000)
    @Column(length = 2000)
    private String description;

    @Min(1)
    @Max(5)
    private int severity;

    @Min(1)
    @Max(5)
    private int businessImpact;

    @Min(1)
    @Max(5)
    private int frequency;

    @Min(1)
    @Max(5)
    private int usersAffected;

    private boolean workaroundAvailable;

    @Min(1)
    @Max(5)
    private int securityImpact;


    private double priorityScore;
    private String priorityLevel;
    private String status = "OPEN";

    private LocalDateTime createdAt = LocalDateTime.now();

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public int getSeverity() {
        return severity;
    }

    public void setSeverity(int severity) {
        this.severity = severity;
    }

    public int getBusinessImpact() {
        return businessImpact;
    }

    public void setBusinessImpact(int businessImpact) {
        this.businessImpact = businessImpact;
    }

    public int getFrequency() {
        return frequency;
    }

    public void setFrequency(int frequency) {
        this.frequency = frequency;
    }

    public int getUsersAffected() {
        return usersAffected;
    }

    public void setUsersAffected(int usersAffected) {
        this.usersAffected = usersAffected;
    }

    public boolean isWorkaroundAvailable() {
        return workaroundAvailable;
    }

    public void setWorkaroundAvailable(boolean workaroundAvailable) {
        this.workaroundAvailable = workaroundAvailable;
    }

    public int getSecurityImpact() {
        return securityImpact;
    }

    public void setSecurityImpact(int securityImpact) {
        this.securityImpact = securityImpact;
    }

    public double getPriorityScore() {
        return priorityScore;
    }

    public void setPriorityScore(double priorityScore) {
        this.priorityScore = priorityScore;
    }

    public String getPriorityLevel() {
        return priorityLevel;
    }

    public void setPriorityLevel(String priorityLevel) {
        this.priorityLevel = priorityLevel;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public Bug() {
    }
}