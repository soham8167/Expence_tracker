interface Expence {
    id:number,
    title: string,
    amount: number
}

let expences : Expence[] = [];

const ipTitle = document.getElementById("title") as HTMLInputElement;
const ipAmount = document.getElementById("amount") as HTMLInputElement;
const expenceList = document.getElementById("expenseList") as HTMLUListElement;
const totalBox = document.getElementById("total") as HTMLSpanElement;

window.onload = () => {
    const saved = localStorage.getItem("expences");
    if(saved){
        expences= JSON.parse(saved);

        renderExpence();
        updateTotal();
    }
}

let handleSubmit = (e: Event): void => {
    e.preventDefault();

    let expence: Expence ={
        id: Date.now(),
        title: ipTitle.value,
        amount: Number(ipAmount.value)

    };

    expences.push(expence);
    saveLocalStorage();
    renderExpence();
    updateTotal();


}


const renderExpence = () : void => {
    expenceList.innerHTML = "";
    expences.forEach((val)=>{
        const li = document.createElement("li")
        li.className="expence-item"
        li.innerHTML= `
         ${val.title} - ₹${val.amount}
         <span class="delete-btn" onclick ="deleteExpence(${val.id})">X</span>
        `
        expenceList.appendChild(li)
    })
}

(window as any).deleteExpence =(id:number)=>{
        
    expences = expences.filter((v)=> v.id !== id)
        saveLocalStorage();
        renderExpence();
        updateTotal();

    }



const updateTotal = ():void=>{
    let total = expences.reduce((acc, curr)=>{
        return acc+curr.amount;
    },0)
    totalBox.textContent= total.toString();
}


let saveLocalStorage = ():void=>{
    localStorage.setItem("expences", JSON.stringify(expences))
}