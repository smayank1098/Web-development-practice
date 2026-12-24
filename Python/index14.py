try:
    number = int(input("Enter a number: "))
    answer = 100 / number
except ValueError:
    print("Invalid input. Please enter a valid integer.")
except ZeroDivisionError:
    print("Cannot divide by zero.") 
else:
    print(f"The result is: {answer}")
finally:
    print("Execution completed.")