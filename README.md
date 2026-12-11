# Student Management System (Core Java)

A beginner-friendly, console-based Student Management System built with Core Java. All files are placed in a single folder, and student records are stored in memory using an `ArrayList`.

## Project Structure

```text
d:\ai\java\
├── Student.java          # Student model (fields, constructor, getters/setters, grade calculation)
├── StudentManager.java   # In-memory ArrayList storage and CRUD operations
├── Main.java             # Console menu and exception handling
└── README.md             # Project documentation and run instructions
```

## Features

1. **Add Student** – Adds a new student with ID, name, age, marks, and contact number (prevents duplicate IDs and validates inputs).
2. **View All Students** – Displays all student records currently stored in memory.
3. **Search Student** – Finds and displays a student record by Student ID.
4. **Update Student** – Updates an existing student's name, age, marks, or contact number (press Enter to keep an existing value).
5. **Delete Student** – Removes a student record by Student ID.
6. **Calculate Grade** – Calculates and displays a student's grade based on their marks:
   - `90 - 100`: A+
   - `80 - 89`: A
   - `70 - 79`: B
   - `60 - 69`: C
   - `50 - 59`: D
   - `Below 50`: F
7. **Exit** – Exits the application.

## How to Compile and Run

Open a terminal inside `d:\ai\java` and run:

1. **Compile all Java files:**

   ```powershell
   javac --release 8 *.java
   ```

   *(Note: If your `java` and `javac` are both JDK 11+, you can also run `javac *.java`.)*

2. **Run the application:**

   ```powershell
   java -cp . Main
   ```

   *(Note: `-cp .` tells Java to load classes from the current folder even if a global `CLASSPATH` environment variable is set.)*
