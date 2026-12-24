class Account:
    def __init__(self,  balance=0):
        self.balance = balance

    def deposit(self, amount):
        if amount>0:
            self.balance += amount
            return self.balance

    def withdraw(self, amount):
        if amount > self.balance:
            return "Insufficient funds"
        else:
            self.balance -= amount
            return self.balance

    def display_balance(self):
        return self.balance