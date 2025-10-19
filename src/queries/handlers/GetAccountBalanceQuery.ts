import Account from "../../domain/Account";
import EventStore from "../../infra/EventStore";
import GetAccountBalanceQuery from "../GetAccountBalanceQuery";

export default class GetAccountBalanceQueryHandler{
    private eventStore: EventStore;

    constructor(eventStore: EventStore){
        this.eventStore = eventStore;
    }

    handle(query: GetAccountBalanceQuery): number{
        const events = this.eventStore.getEventsForAccount(query.accountId);
        const account = new Account(query.accountId);

        events.forEach((event) => {
            account.apply(event);
        })

        return account.balance;
    }
}