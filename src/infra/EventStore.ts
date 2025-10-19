class EventStore {
    private events: { [accountId: string]: any[]} = {};

    append(event: any): void{
        if(!this.events[event.accountId]){
            this.events[event.accountId] = [];
        }
        this.events[event.accountId].push(event);
    }

    getEventsForAccount(accountId: string): any[]{
        return this.events[accountId] || [];
    }
}

export default EventStore;