
package com.publicesafity.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.publicesafity.entity.Alert;
import java.util.List;
public interface AlertRepo extends JpaRepository<Alert,Long>{
 List<Alert> findByStatus(String status);
}
