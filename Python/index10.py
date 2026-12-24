class Student:
    school="ABC School"
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def display(self):
        print(f"Name: {self.name}, Marks: {self.marks}")
s1=Student("Ravi",88)
s1.display()