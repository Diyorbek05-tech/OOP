"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 1-TOPSHIRIQ 
class Animal {
}
class Dog extends Animal {
    makeSound() {
        console.log("Woof");
    }
}
const dog = new Dog();
dog.makeSound();
// 2-TOPSHIRIQ
class User {
    id;
    email;
    constructor(id, email) {
        this.id = id;
        this.email = email;
    }
    getEmail() {
        return this.email;
    }
    changeEmail(newEmail) {
        if (newEmail.includes("@")) {
            this.email = newEmail;
            console.log(`Email o'zgartirildi: ${newEmail}`);
        }
        else {
            console.log("Email noto'g'ri, @ belgisini kiritish shart");
        }
    }
}
const user = new User(1, "abcd@gmail.com");
console.log(user.getEmail());
user.changeEmail("diyorbeksharifov2005@gmail.com");
user.changeEmail("diyorbek");
// 3-TOPSHIRIQ
class UserAccount {
    _username;
    _email;
    _password;
    _loginAttempts;
    _isBlocked;
    constructor(username, email, password) {
        this._username = username;
        this._email = email;
        this._password = password;
        this._loginAttempts = 0;
        this._isBlocked = false;
    }
    setUsername(username) {
        this._username = username;
    }
    setEmail(email) {
        this._email = email;
    }
    setPassword(password) {
        this._password = password;
    }
    getStatus() {
        return this._isBlocked ? "Blocked" : "Active";
    }
    login(password) {
        if (this._isBlocked) {
            console.log("Akkaunt bloklangan");
            return false;
        }
        if (password !== this._password) {
            this._loginAttempts++;
            console.log(`Notogri parol. Urinish: ${this._loginAttempts}/3`);
            if (this._loginAttempts >= 3) {
                this._isBlocked = true;
                console.log("  Akkaunt bloklandi");
            }
            return false;
        }
        this._loginAttempts = 0;
        console.log(" Muvaffaqiyatli");
        return true;
    }
    getUsername() {
        return this._username;
    }
    getEmail() {
        return this._email;
    }
}
const account = new UserAccount("qwerty", "qwerty@gmail.com", "123456a");
console.log(account.getStatus());
account.login("QWERTY");
account.login("QWERTY");
account.login("QWERTY");
console.log(account.getStatus());
account.login("123456");
console.log(" Yangi akkaunt ");
const account2 = new UserAccount("robert", "robert@gmail.com", "s123456");
account2.login("123456");
account2.login("s123456");
console.log(account2.getStatus());
//# sourceMappingURL=index.js.map