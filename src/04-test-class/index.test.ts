import {
  BankAccount,
  getBankAccount,
  SynchronizationFailedError,
} from './index';

describe('BankAccount', () => {
  let account: BankAccount;
  beforeEach(() => {
    account = getBankAccount(1000);
  });
  test('should create account with initial balance', () => {
    account = getBankAccount(1000);
    expect(account).toBeInstanceOf(BankAccount);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    expect(() => account.withdraw(1001)).toThrow(
      'Insufficient funds: cannot withdraw more than 1000',
    );
  });

  test('should throw error when transferring more than balance', () => {
    expect(() => account.transfer(2000, getBankAccount(100))).toThrow(
      'Insufficient funds: cannot withdraw more than 1000',
    );
  });

  test('should throw error when transferring to the same account', () => {
    expect(() => account.transfer(500, account)).toThrow('Transfer failed');
  });

  test('should deposit money', () => {
    expect(account.deposit(2000).getBalance()).toBe(3000);
  });

  test('should withdraw money', () => {
    const balance = account.withdraw(100).getBalance();
    expect(balance).toBe(900);
  });

  test('should transfer money', () => {
    const newAccount = getBankAccount(100);
    const balance = account.transfer(150, newAccount).getBalance();
    expect(balance).toBe(850);
    expect(newAccount.getBalance()).toBe(250);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    expect.assertions(1);
    const res = await account.fetchBalance();
    const isValid = res === null || (res >= 0 && res <= 100);
    expect(isValid).toBe(true);
  });

  test('should set new balance if fetchBalance returned number', async () => {
    class TestAccount extends BankAccount {
      async fetchBalance() {
        return 200;
      }
    }
    const testAccount = new TestAccount(500);
    await testAccount.synchronizeBalance();
    expect(testAccount.getBalance()).toBe(200);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    expect.assertions(2);
    class TestAccount extends BankAccount {
      async fetchBalance() {
        return null;
      }
    }
    const testAccount = new TestAccount(123);
    try {
      await testAccount.synchronizeBalance();
    } catch (error) {
      expect(error).toBeInstanceOf(SynchronizationFailedError);
      expect((error as SynchronizationFailedError).message).toMatch(
        'Synchronization failed',
      );
    }
  });
});
