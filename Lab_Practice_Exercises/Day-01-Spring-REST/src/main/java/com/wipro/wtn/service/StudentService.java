package com.wipro.wtn.service;

import com.wipro.wtn.exception.InvalidMarksException;
import com.wipro.wtn.exception.DuplicateStudentException;
import com.wipro.wtn.exception.StudentNotFoundException;
import com.wipro.wtn.model.Student;
import com.wipro.wtn.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {
    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public List<Student> getAll() {
        return repository.findAll();
    }

    public Page<Student> getPage(Pageable pageable) {
        return repository.findAll(pageable);
    }

    public Student getById(Long id) {
        return repository.findById(id)
            .orElseThrow(() -> new StudentNotFoundException(id));
    }

    public Student create(Student student) {
        validateMarks(student.getMarks());
        if (!repository.findByStudentName(student.getStudentName()).isEmpty()) {
            throw new DuplicateStudentException("A student with this name already exists");
        }
        return repository.save(student);
    }

    public Student update(Long id, Student request) {
        validateMarks(request.getMarks());
        Student existing = getById(id);
        existing.setStudentName(request.getStudentName());
        existing.setDepartment(request.getDepartment());
        existing.setEmail(request.getEmail());
        existing.setMarks(request.getMarks());
        return repository.save(existing);
    }

    public void delete(Long id) {
        getById(id);
        repository.deleteById(id);
    }

    public List<Student> findByDepartment(String department) {
        return repository.findByDepartment(department);
    }

    public List<Student> search(String name) {
        return repository.searchByName(name);
    }

    public List<Student> findMarksGreaterThan(double marks) {
        return repository.findByMarksGreaterThan(marks);
    }

    private void validateMarks(double marks) {
        if (marks < 0 || marks > 100) throw new InvalidMarksException(marks);
    }
}
