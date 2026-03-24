
package com.publicesafity.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.publicesafity.entity.Police;
import java.util.Optional;
public interface PoliceRepo extends JpaRepository<Police,Long>{
 Optional<Police> findByEmailAndPassword(String email,String password);
}
