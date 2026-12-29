package com.wipro.sms.result.repository;

import com.wipro.sms.result.model.Result;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ResultRepository extends JpaRepository<Result, Long> {
    java.util.List<Result> findByStudentId(Long studentId);
}
