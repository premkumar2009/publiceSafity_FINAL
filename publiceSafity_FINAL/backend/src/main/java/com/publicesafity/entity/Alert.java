
package com.publicesafity.entity;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "alerts")
public class Alert {
 @Id
 @GeneratedValue(strategy = GenerationType.IDENTITY)
 public Long id;
 
 public String type;           // e.g., "Missing Person"
 public String location;
 public String status = "ACTIVE";
 
 // Person Details
 public String name;
 public String age;
 public String parentPhone;
 public String policePhone;
 public String photo;          // file path/name
 
 public LocalDateTime createdAt = LocalDateTime.now();
}
