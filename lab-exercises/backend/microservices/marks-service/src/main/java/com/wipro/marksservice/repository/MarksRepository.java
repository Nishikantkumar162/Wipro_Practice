package com.wipro.marksservice.repository;
import com.wipro.marksservice.entity.Marks;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
public interface MarksRepository extends JpaRepository<Marks,Long> {
 List<Marks> findByStudentId(Long studentId);
}
