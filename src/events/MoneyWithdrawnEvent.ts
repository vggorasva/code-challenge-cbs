class MoneyWithdrawnEvent{
    type: string = 'MoneyWithdrawnEvent';
    constructor(
        public readonly accountId: string,
        public readonly amount: number,
        public readonly balance: number
    ){
        
    }
}

export default MoneyWithdrawnEvent;