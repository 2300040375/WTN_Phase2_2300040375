package com.wipro.wtn.service;

import com.wipro.wtn.exception.StudentNotFoundException;
import com.wipro.wtn.exception.DuplicateStudentException;
import com.wipro.wtn.model.Student;
import com.wipro.wtn.repository.StudentRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {
    @Mock
    StudentRepository repository;

    @InjectMocks
    StudentService service;

    @Test
    void createsStudent() {
        Student student = new Student("Asha", "CSE", "asha@example.com", 88);
        when(repository.save(student)).thenReturn(student);
        assertEquals(student, service.create(student));
        verify(repository).save(student);
    }

    @Test
    void retrievesStudent() {
        Student student = new Student("Asha", "CSE", "asha@example.com", 88);
        student.setStudentId(1L);
        when(repository.findById(1L)).thenReturn(Optional.of(student));
        assertEquals(student, service.getById(1L));
    }

    @Test
    void throwsWhenStudentMissing() {
        when(repository.findById(99L)).thenReturn(Optional.empty());
        assertThrows(StudentNotFoundException.class, () -> service.getById(99L));
    }

    @Test
    void rejectsDuplicateStudentName() {
        Student existing = new Student("Asha", "CSE", "asha@example.com", 88);
        Student request = new Student("Asha", "ECE", "new@example.com", 75);
        when(repository.findByStudentName("Asha")).thenReturn(List.of(existing));

        assertThrows(DuplicateStudentException.class, () -> service.create(request));
        verify(repository, never()).save(request);
    }

    @Test
    void deletesStudent() {
        Student student = new Student("Asha", "CSE", "asha@example.com", 88);
        when(repository.findById(1L)).thenReturn(Optional.of(student));
        service.delete(1L);
        verify(repository).deleteById(1L);
    }
}
