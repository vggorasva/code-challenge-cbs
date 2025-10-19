export default class WithdrawMoneyCommand {
    accountId: string;
    amount: number;

    constructor(accountId: string, amount: number){
        this.accountId = accountId;
        this.amount = amount
    }
}