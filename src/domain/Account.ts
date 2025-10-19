class Account {
    balance: number;

    constructor(private accountId: string){
        this.balance = 1000 //default starting balance
    }

    apply(event: any): void{
        switch(event.type){
            case 'MoneyWithdrawnEvent':
                this.balance -= event.amount;
                break;
        }
    }
}

export default Account;