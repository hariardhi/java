import java.util.ArrayList;

/**
 * Manages the collection of Student objects in memory using an ArrayList.
 * Handles CRUD operations (Create, Read, Update, Delete) and grade lookup.
 */
public class StudentManager {
    // In-memory storage for student records
    private final ArrayList<Student> students;

    // Constructor initializes an empty list
    public StudentManager() {
        this.students = new ArrayList<Student>();
    }

    // Create: Add a new student if the ID does not already exist
    public boolean addStudent(Student student) {
        if (findStudentById(student.getStudentId()) != null) {
            return false; // Duplicate ID found
        }
        students.add(student);
        return true;
    }

    // Read: Return all student records
    public ArrayList<Student> getAllStudents() {
        return students;
    }

    // Read: Search for a student by Student ID
    public Student findStudentById(int studentId) {
        for (Student student : students) {
            if (student.getStudentId() == studentId) {
                return student;
            }
        }
        return null;
    }

    // Update: Update existing student details
    public boolean updateStudent(int studentId, String newName, int newAge, double newMarks, String newContact) {
        Student student = findStudentById(studentId);
        if (student == null) {
            return false;
        }
        student.setName(newName);
        student.setAge(newAge);
        student.setMarks(newMarks);
        student.setContactNumber(newContact);
        return true;
    }

    // Delete: Remove a student record by Student ID
    public boolean deleteStudent(int studentId) {
        Student student = findStudentById(studentId);
        if (student == null) {
            return false;
        }
        students.remove(student);
        return true;
    }

    // Check if the student list is empty
    public boolean isEmpty() {
        return students.isEmpty();
    }
}
