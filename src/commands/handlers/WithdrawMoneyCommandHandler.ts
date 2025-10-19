import Account from "../../domain/Account";
import InsufficientFundsEvent from "../../events/InsufficientFundsEvent";
import MoneyWithdrawnEvent from "../../events/MoneyWithdrawnEvent";
import EventStore from "../../infra/EventStore";
import WithdrawMoneyCommand from "../WithdrawMoneyCommand";


export default class WithdrawMoneyCommandHandler{
    private eventStore: EventStore;
    constructor(eventStore: EventStore){
        this.eventStore = eventStore;
    }

    handle(command: WithdrawMoneyCommand): void {
        //check if withdrwal amount is valid
        if(command.amount <= 0)
            throw new Error('Please enter valid amount for withdrwal')
        
        const events = this.eventStore.getEventsForAccount(command.accountId);
        const account = this.rebuildAccountFromEvents(command.accountId, events);

        if(account.balance >= command.amount){
            //If have a sufficient amount only then emit MoneyWithdrawnEvent
            const event = new MoneyWithdrawnEvent(command.accountId, command.amount, account.balance);
            this.eventStore.append(event);
        }
        else {
            //If do not have a sufficient amount then emit InsufficientFundsEvent
            const event = new InsufficientFundsEvent(command.accountId, command.amount, account.balance);
            this.eventStore.append(event)
        }
    }

    private rebuildAccountFromEvents(accountId: string, events: any[]): Account{
        const account = new Account(accountId);

        events.forEach((event) => {
            account.apply(event);
        })

        return account;
    }
}