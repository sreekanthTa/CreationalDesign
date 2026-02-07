//SingleTon
class WithoutSingleTon{
    constructor(){
        console.log("Without SingleTon");
    }
}

const withoutSingleTon1 = new WithoutSingleTon()
const withoutSingleTon2 = new WithoutSingleTon()

console.log(withoutSingleTon1 === withoutSingleTon2) // false

// What is the issue with this code?
// we can create multiple instances of the class, which is not good for single ton pattern

// SOL: single ton pattern

class SingleTon{
    private static instance: SingleTon

    private constructor(){
        console.log("SingleTon");
    }

    static getInstance(): SingleTon{
        if(!SingleTon.instance){
            SingleTon.instance = new SingleTon()
        }
        return SingleTon.instance
    }
}

const singleTon1 = SingleTon.getInstance()
const singleTon2 = SingleTon.getInstance()

console.log(singleTon1 === singleTon2) // true

// What is the issue with this code?
// we can only create one instance of the class, which is good for single ton pattern