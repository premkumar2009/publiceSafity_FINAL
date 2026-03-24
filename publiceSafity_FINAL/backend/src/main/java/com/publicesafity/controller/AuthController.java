
package com.publicesafity.controller;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import com.publicesafity.repository.PoliceRepo;
import com.publicesafity.entity.Police;
@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {
 private final PoliceRepo repo;
 public AuthController(PoliceRepo repo){this.repo=repo;}
 @PostMapping("/login")
 public ResponseEntity<?> login(@RequestBody Police p){
    var opt = repo.findByEmailAndPassword(p.email,p.password);
    if(opt.isPresent()){
       return ResponseEntity.ok(opt.get());
    }
    return ResponseEntity.status(401).body("Invalid credentials");
 }

 @PostMapping("/signup")
 public ResponseEntity<?> signup(@RequestBody Police p){
     if(repo.findByEmailAndPassword(p.email, p.password).isPresent()) {
         return ResponseEntity.badRequest().body("User already exists");
     }
     repo.save(p);
     return ResponseEntity.ok("Signup successful");
 }
}
