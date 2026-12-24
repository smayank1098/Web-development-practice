class amount:
    self.amount = 0
if amount<=0:
    raise ValueError("Deposit amount must be positive")
class InsufficientBalanceError(Exception):
    pass
class balance:
    self.balance = 0
if withdrawal  > balance:
    raise InsufficientBalanceError("Insufficient funds for withdrawal")
