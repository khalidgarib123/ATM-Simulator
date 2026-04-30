def check_balance(balance):
    print(f"Current Balance: ${balance}")

def deposit(balance, amount):
    balance += amount
    print(f"Successfully deposited: ${amount}")
    return balance

def withdraw(balance, amount):
    if amount > balance:
        print("Error: Insufficient funds!")
        return balance
    else:
        balance -= amount
        print(f"Successfully withdrew: ${amount}")
        return balance