class HelloWorld {
    constructor(public message: string) {
        this.message = message;
    }
}
var hello = new HelloWorld('Hello TypeScript');
console.log(hello.message);
console.log('First TypeScript File');
console.log('Second TypeScript File');

export {};
