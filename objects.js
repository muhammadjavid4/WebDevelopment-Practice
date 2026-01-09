const students = {
    name:"javeed",
    age:22,
    marks:100,
    printMarks: function(){
        console.log("marks= ",this.marks)
    },
};

const employee = {
    name:"yaseen",
    taxCal(){
        console.log("tax is 10%");
    },
    taxCal2: function(){
        console.log("tax is 10%");
    },
};

const javid={
    salary:50000,
    taxCal(){
        console.log("tax is 20%");
    },
};
const pasha={
    salary:50000,
};
const muhammad={
    salary:50000,
};
const ahmad={
    salary:50000,
};

javid.__proto__=employee;
pasha.__proto__=employee;
muhammad.__proto__=employee;
ahmad.__proto__=employee;


const asmaniKitabe = {
    name:"allah",
    printAsnamiKitabe(){
        console.log("a ek asmani kitab hai jo allah ne nazil ki!");
    },
};

const Quran={
    naam:"Quran",
};

Quran.__proto__=asmaniKitabe;


class ToyotaCar{
    constructor(brand,mlg){
        console.log("creating new object");
        this.brand=brand;
        this.mileage=mlg;
    }
    start(){
        console.log("started");
    }
    stop(){
        console.log("stopped");
    }
    setBrand(brandname){
        this.brand=brandname;
    }
    VehNo(vno){
        this.no=vno;
    }
}

let fortuner=new ToyotaCar();
fortuner.setBrand("Muhammad SAW");
fortuner.VehNo("TG29 BA 2400 ");
let lexus=new ToyotaCar();
lexus.setBrand("Moosa AS");
lexus.VehNo("TG19 CA 2890 ");
let tesla=new ToyotaCar("tesla speceX",19);
let ev=new ToyotaCar("ev",26);
console.log(ev);
let tata=new ToyotaCar();




