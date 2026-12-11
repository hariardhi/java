/**
 * Represents a single student record.
 * Demonstrates encapsulation by keeping fields private and providing
 * public getter and setter methods.
 */
public class Student {
    // Private fields (Encapsulation)
    private int studentId;
    private String name;
    private int age;
    private double marks;
    private String contactNumber;

    // Constructor to initialize a Student object
    public Student(int studentId, String name, int age, double marks, String contactNumber) {
        setStudentId(studentId);
        setName(name);
        setAge(age);
        setMarks(marks);
        setContactNumber(contactNumber);
    }

    // Getter and Setter methods
    public int getStudentId() {
        return studentId;
    }

    public void setStudentId(int studentId) {
        if (studentId <= 0) {
            throw new IllegalArgumentException("Student ID must be a positive number.");
        }
        this.studentId = studentId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        if (name == null || name.trim().isEmpty()) {
            throw new IllegalArgumentException("Student name cannot be empty.");
        }
        this.name = name.trim();
    }

    public int getAge() {
        return age;
    }

    public void setAge(int age) {
        if (age < 5 || age > 100) {
            throw new IllegalArgumentException("Age must be between 5 and 100.");
        }
        this.age = age;
    }

    public double getMarks() {
        return marks;
    }

    public void setMarks(double marks) {
        if (marks < 0 || marks > 100) {
            throw new IllegalArgumentException("Marks must be between 0 and 100.");
        }
        this.marks = marks;
    }

    public String getContactNumber() {
        return contactNumber;
    }

    public void setContactNumber(String contactNumber) {
        if (contactNumber == null || !contactNumber.trim().matches("\\d{7,15}")) {
            throw new IllegalArgumentException("Contact number must contain 7 to 15 digits.");
        }
        this.contactNumber = contactNumber.trim();
    }

    /**
     * Calculates and returns the letter grade based on the student's marks.
     */
    public String calculateGrade() {
        if (marks >= 90) {
            return "A+";
        } else if (marks >= 80) {
            return "A";
        } else if (marks >= 70) {
            return "B";
        } else if (marks >= 60) {
            return "C";
        } else if (marks >= 50) {
            return "D";
        } else {
            return "F";
        }
    }

    // Returns a clean formatted summary of the student record
    @Override
    public String toString() {
        return String.format(
            "ID: %d | Name: %s | Age: %d | Marks: %.2f | Contact: %s",
            studentId, name, age, marks, contactNumber
        );
    }
}
