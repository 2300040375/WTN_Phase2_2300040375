package com.wipro.wtn.repository;

import com.wipro.wtn.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {
    List<Student> findByDepartment(String department);
    List<Student> findByStudentName(String studentName);
    List<Student> findByMarksGreaterThan(double marks);

    @Query("select s from Student s where lower(s.studentName) like lower(concat('%', :name, '%'))")
    List<Student> searchByName(String name);
}
