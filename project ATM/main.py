import atm_logic

def run_atm():
    balance = 1000 
    pin = "1234"

    print("--- Welcome to ATM Simulator ---")
    user_pin = input("Please enter your PIN: ")

    if user_pin == pin:
        while True:
            print("\n1. Check Balance\n2. Deposit\n3. Withdraw\n4. Exit")
            choice = input("Choose an option: ")
            
            if choice == "1":
                atm_logic.check_balance(balance)
            elif choice == "2":
                try:
                    amount = float(input("Enter deposit amount: "))
                    balance = atm_logic.deposit(balance, amount)
                except ValueError:
                    print("Error: Please enter a valid number.")
            elif choice == "3":
                try:
                    amount = float(input("Enter withdrawal amount: "))
                    balance = atm_logic.withdraw(balance, amount)
                except ValueError:
                    print("Error: Please enter a valid number.")
            elif choice == "4":
                print("Thank you for using our services!")
                break
    else:
        print("Incorrect PIN!")

if __name__ == "__main__":
    run_atm()