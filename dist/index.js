export class User {
    constructor(name, email, password, phone, age, id) {
        this.name = '';
        this.email = '';
        this.password = '';
        this.phone = '';
        this.age = 0;
        this.name = name;
        this.email = email;
        this.age = age;
        this.id = id;
        this.password = password;
        this.phone = phone;
    }
    displayInfo() {
        console.log(this.name, this.age, this.email, this.phone);
    }
}
let user = new User("shery", "shery@gamil.com", '142554', '0102121', 29, 1245);
user.displayInfo();
//# sourceMappingURL=index.js.map