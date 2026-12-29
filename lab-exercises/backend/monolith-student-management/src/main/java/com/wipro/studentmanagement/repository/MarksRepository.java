package com.wipro.studentmanagement.repository;
import com.wipro.studentmanagement.entity.Marks;
import java.util.List;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
public interface MarksRepository extends JpaRepository<Marks,Long> {
 List<Marks> findByStudentStudentId(Long studentId);
 @Query("SELECT AVG(m.score) FROM Marks m WHERE m.student.studentId=:studentId")
 Double findAverageScoreByStudent(@Param("studentId") Long studentId);
}
