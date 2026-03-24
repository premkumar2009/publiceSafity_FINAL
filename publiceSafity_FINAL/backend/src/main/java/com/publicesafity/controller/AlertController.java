
package com.publicesafity.controller;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.Optional;
import java.util.List;
import com.publicesafity.repository.AlertRepo;
import com.publicesafity.entity.Alert;
@RestController
@RequestMapping("/api/alerts")
@CrossOrigin
public class AlertController {
 private final AlertRepo repo;
 public AlertController(AlertRepo repo){this.repo=repo;}
 @PostMapping
 public Alert create(@RequestBody Alert a){ return repo.save(a); }
 @GetMapping("/public")
 public List<Alert> publicAlerts(){ return repo.findByStatus("ACTIVE");}

 @GetMapping("/{id}")
 public ResponseEntity<Alert> getAlert(@PathVariable Long id){
	Optional<Alert> o = repo.findById(id);
	return o.map(ResponseEntity::ok).orElseGet(()->ResponseEntity.notFound().build());
 }

 @PutMapping("/{id}")
 public ResponseEntity<Alert> updateAlert(@PathVariable Long id, @RequestBody Alert updated){
	return repo.findById(id).map(existing->{
		existing.type = updated.type != null ? updated.type : existing.type;
		existing.location = updated.location != null ? updated.location : existing.location;
		existing.name = updated.name != null ? updated.name : existing.name;
		existing.age = updated.age != null ? updated.age : existing.age;
		existing.parentPhone = updated.parentPhone != null ? updated.parentPhone : existing.parentPhone;
		existing.policePhone = updated.policePhone != null ? updated.policePhone : existing.policePhone;
		existing.photo = updated.photo != null ? updated.photo : existing.photo;
		existing.status = updated.status != null ? updated.status : existing.status;
		repo.save(existing);
		return ResponseEntity.ok(existing);
	}).orElseGet(()->ResponseEntity.notFound().build());
 }

 @DeleteMapping("/{id}")
 public ResponseEntity<?> deleteAlert(@PathVariable Long id){
	return repo.findById(id).map(existing -> {
		existing.status = "INACTIVE";
		repo.save(existing);
		return ResponseEntity.ok().build();
	}).orElseGet(() -> ResponseEntity.notFound().build());
 }
}
