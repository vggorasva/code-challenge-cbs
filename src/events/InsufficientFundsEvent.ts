class InsufficientFundsEvent{
    type: string = 'InsufficientFundsEvent';
    constructor(
        public readonly accountId: string,
        public readonly amount: number,
        public readonly balance: number
    ){
        
    }
}
export default InsufficientFundsEvent;