import java.util.ArrayList;
import java.util.Scanner;

/**
 * Console-based entry point for the Student Management System.
 * Displays the menu, handles user input, and catches invalid input exceptions.
 */
public class Main {
    private static final Scanner scanner = new Scanner(System.in);
    private static final StudentManager manager = new StudentManager();

    public static void main(String[] args) {
        boolean running = true;

        System.out.println("==========================================");
        System.out.println("   Welcome to Student Management System   ");
        System.out.println("==========================================");

        while (running) {
            printMenu();
            int choice = readInt("Enter your choice (1-7): ");

            switch (choice) {
                case 1:
                    addStudent();
                    break;
                case 2:
                    viewAllStudents();
                    break;
                case 3:
                    searchStudent();
                    break;
                case 4:
                    updateStudent();
                    break;
                case 5:
                    deleteStudent();
                    break;
                case 6:
                    calculateStudentGrade();
                    break;
                case 7:
                    System.out.println("Exiting Student Management System. Goodbye!");
                    running = false;
                    break;
                default:
                    System.out.println("Invalid choice. Please select a number between 1 and 7.");
            }
        }

        scanner.close();
    }

    // Displays the main console menu
    private static void printMenu() {
        System.out.println("\n--- Main Menu ---");
        System.out.println("1. Add Student");
        System.out.println("2. View All Students");
        System.out.println("3. Search Student");
        System.out.println("4. Update Student");
        System.out.println("5. Delete Student");
        System.out.println("6. Calculate Grade");
        System.out.println("7. Exit");
    }

    // 1. Add a new student
    private static void addStudent() {
        System.out.println("\n--- Add New Student ---");
        try {
            int id = readInt("Enter Student ID (positive integer): ");
            if (manager.findStudentById(id) != null) {
                System.out.println("Error: A student with ID " + id + " already exists.");
                return;
            }

            String name = readNonEmptyString("Enter Student Name: ");
            int age = readInt("Enter Age (5-100): ");
            double marks = readDouble("Enter Marks (0-100): ");
            String contact = readNonEmptyString("Enter Contact Number (7-15 digits): ");

            Student student = new Student(id, name, age, marks, contact);
            if (manager.addStudent(student)) {
                System.out.println("Student added successfully!");
            }
        } catch (IllegalArgumentException e) {
            System.out.println("Invalid input: " + e.getMessage());
        }
    }

    // 2. Display all student records
    private static void viewAllStudents() {
        System.out.println("\n--- All Student Records ---");
        ArrayList<Student> students = manager.getAllStudents();
        if (students.isEmpty()) {
            System.out.println("No student records found.");
            return;
        }

        for (Student student : students) {
            System.out.println(student);
        }
        System.out.println("Total Students: " + students.size());
    }

    // 3. Search for a student by ID
    private static void searchStudent() {
        System.out.println("\n--- Search Student ---");
        if (manager.isEmpty()) {
            System.out.println("No student records available to search.");
            return;
        }

        int id = readInt("Enter Student ID to search: ");
        Student student = manager.findStudentById(id);
        if (student == null) {
            System.out.println("Student with ID " + id + " not found.");
        } else {
            System.out.println("Student Found:");
            System.out.println(student);
        }
    }

    // 4. Update an existing student's information
    private static void updateStudent() {
        System.out.println("\n--- Update Student ---");
        if (manager.isEmpty()) {
            System.out.println("No student records available to update.");
            return;
        }

        int id = readInt("Enter Student ID to update: ");
        Student existing = manager.findStudentById(id);
        if (existing == null) {
            System.out.println("Student with ID " + id + " not found.");
            return;
        }

        System.out.println("Current Record: " + existing);
        System.out.println("(Press Enter without typing to keep the current value)");

        try {
            System.out.print("Enter New Name [" + existing.getName() + "]: ");
            String nameInput = scanner.nextLine().trim();
            String newName = nameInput.isEmpty() ? existing.getName() : nameInput;

            System.out.print("Enter New Age [" + existing.getAge() + "]: ");
            String ageInput = scanner.nextLine().trim();
            int newAge = ageInput.isEmpty() ? existing.getAge() : Integer.parseInt(ageInput);

            System.out.print("Enter New Marks [" + existing.getMarks() + "]: ");
            String marksInput = scanner.nextLine().trim();
            double newMarks = marksInput.isEmpty() ? existing.getMarks() : Double.parseDouble(marksInput);

            System.out.print("Enter New Contact Number [" + existing.getContactNumber() + "]: ");
            String contactInput = scanner.nextLine().trim();
            String newContact = contactInput.isEmpty() ? existing.getContactNumber() : contactInput;

            // Validate on a temporary object before modifying the stored record
            new Student(id, newName, newAge, newMarks, newContact);
            manager.updateStudent(id, newName, newAge, newMarks, newContact);
            System.out.println("Student record updated successfully!");
        } catch (NumberFormatException e) {
            System.out.println("Invalid number format. Update cancelled.");
        } catch (IllegalArgumentException e) {
            System.out.println("Invalid input: " + e.getMessage() + " Update cancelled.");
        }
    }

    // 5. Delete a student record
    private static void deleteStudent() {
        System.out.println("\n--- Delete Student ---");
        if (manager.isEmpty()) {
            System.out.println("No student records available to delete.");
            return;
        }

        int id = readInt("Enter Student ID to delete: ");
        if (manager.deleteStudent(id)) {
            System.out.println("Student with ID " + id + " deleted successfully.");
        } else {
            System.out.println("Student with ID " + id + " not found.");
        }
    }

    // 6. Calculate and display grade for a student
    private static void calculateStudentGrade() {
        System.out.println("\n--- Calculate Student Grade ---");
        if (manager.isEmpty()) {
            System.out.println("No student records available.");
            return;
        }

        int id = readInt("Enter Student ID: ");
        Student student = manager.findStudentById(id);
        if (student == null) {
            System.out.println("Student with ID " + id + " not found.");
        } else {
            System.out.printf(
                "Student: %s (ID: %d) | Marks: %.2f | Grade: %s%n",
                student.getName(),
                student.getStudentId(),
                student.getMarks(),
                student.calculateGrade()
            );
        }
    }

    // Helper method to safely read an integer using try-catch
    private static int readInt(String prompt) {
        while (true) {
            System.out.print(prompt);
            String input = scanner.nextLine().trim();
            try {
                return Integer.parseInt(input);
            } catch (NumberFormatException e) {
                System.out.println("Invalid number. Please enter a valid integer.");
            }
        }
    }

    // Helper method to safely read a decimal number using try-catch
    private static double readDouble(String prompt) {
        while (true) {
            System.out.print(prompt);
            String input = scanner.nextLine().trim();
            try {
                return Double.parseDouble(input);
            } catch (NumberFormatException e) {
                System.out.println("Invalid number. Please enter a valid numeric value.");
            }
        }
    }

    // Helper method to ensure text input is not blank
    private static String readNonEmptyString(String prompt) {
        while (true) {
            System.out.print(prompt);
            String input = scanner.nextLine().trim();
            if (!input.isEmpty()) {
                return input;
            }
            System.out.println("Input cannot be empty. Please try again.");
        }
    }
}
