//////////////////observer pattern//////////////////////

/////////////observer class////////////

class PhoneObserver {
  constructor(name, onNotify) {
    this.name = name;
    this.onNotify = onNotify;
  }

  /////// Called by Telephone whenever a number is dialled/////
  update(phoneNumber) {
    this.onNotify(phoneNumber);
  }
}

/////////////Telephone class////////////

class Telephone {
  constructor() {
    this.phoneNumbers = new Set();
    this.observers = [];
  }

  //////// Phone number management //////////
  AddPhoneNumber(number) {
    this.phoneNumbers.add(number);
    console.log(`Phone number ${number} added.`);
  }

  RemovePhoneNumber(number) {
    if (this.phoneNumbers.delete(number)) {
      console.log(`Phone number ${number} removed.`);
    } else {
      console.log(`Phone number ${number} not found.`);
    }
  }

  DialPhoneNumber(number) {
    if (!this.phoneNumbers.has(number)) {
      console.log(`Cannot dial ${number} : not in the phone book`);
      return;
    }
    this.notifyObservers(number);
  }

  ////// Observer management ////////////
  addObserver(observer) {
    this.observers.push(observer);
  }

  removeObserver(observer) {
    this.observers = this.observers.filter((obs) => obs !== observer);
  }

  notifyObservers(phoneNumber) {
    this.observers.forEach((observer) => observer.update(phoneNumber));
  }
}

////////Setup default phone numbers////////
const telephone = new Telephone();

// Observers 1 : print just the phone number
const observer1 = new PhoneObserver("Observer 1", (phoneNumber) => {
  console.log(phoneNumber);
});

//// Observer 2 — prints "Now Dialling <number>"
const observer2 = new PhoneObserver("Observer 2", (phoneNumber) => {
  console.log(`Observer 2 notified: Now Dialing ${phoneNumber}`);
});

telephone.addObserver(observer1);
telephone.addObserver(observer2);

telephone.AddPhoneNumber("1234567890");
telephone.AddPhoneNumber("9876543210");
telephone.AddPhoneNumber("5555555555");

telephone.DialPhoneNumber("1234567890"); // In phone book
telephone.DialPhoneNumber("1111111111"); // Not in phone book : no notification

telephone.RemovePhoneNumber("9876543210");
telephone.DialPhoneNumber("9876543210"); // Not in phone book : just remove from phone book
