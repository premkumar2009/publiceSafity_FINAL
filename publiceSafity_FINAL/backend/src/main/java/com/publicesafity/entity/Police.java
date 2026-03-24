
package com.publicesafity.entity;
import jakarta.persistence.*;
@Entity
public class Police {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY)
 public Long id;
 public String name;
 public String email;
 public String phone;
 public String password;
}
