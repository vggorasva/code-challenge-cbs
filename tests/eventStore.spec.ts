import WithdrawMoneyCommandHandler from "../src/commands/handlers/WithdrawMoneyCommandHandler";
import WithdrawMoneyCommand from "../src/commands/WithdrawMoneyCommand";
import InsufficientFundsEvent from "../src/events/InsufficientFundsEvent";
import MoneyWithdrawnEvent from "../src/events/MoneyWithdrawnEvent";
import EventStore from "../src/infra/EventStore";
import GetAccountBalanceQuery from "../src/queries/GetAccountBalanceQuery";
import GetAccountBalanceQueryHandler from "../src/queries/handlers/GetAccountBalanceQuery";


describe('Withdraw Money', () => {
    let eventStore: EventStore;
    let withdrawMoneyCommandHandler: WithdrawMoneyCommandHandler;
    let getAccountBalanceQueryHandler: GetAccountBalanceQueryHandler;

    beforeEach(() => {
        eventStore = new EventStore();
        withdrawMoneyCommandHandler = new WithdrawMoneyCommandHandler(eventStore);
        getAccountBalanceQueryHandler = new GetAccountBalanceQueryHandler(eventStore);

    })

    it('should withdraw money successfully when balance is sufficient', () => {
        const accountId = '1223334'
        const withdrawAmount = 200;

        const command = new WithdrawMoneyCommand(accountId, withdrawAmount);
        withdrawMoneyCommandHandler.handle(command);

        const finalBalance = getAccountBalanceQueryHandler.handle(new GetAccountBalanceQuery(accountId));
        expect(finalBalance).toBe(800)

        const events = eventStore.getEventsForAccount(accountId);
        expect(events.length).toBe(1);
        expect(events[0].type).toBe('MoneyWithdrawnEvent')
    })

    it('should emit InsufficientFundsEvent when balance is insufficient', () => {
        const accountId = '1223335';
        const withdrawAmount = 1111;

        const command = new WithdrawMoneyCommand(accountId, withdrawAmount);
        withdrawMoneyCommandHandler.handle(command);

        const events = eventStore.getEventsForAccount(accountId);
        
        expect(events.length).toBe(1);
        expect(events[0].type).toBe('InsufficientFundsEvent')

    })
    it('should throw error if withdrawal amount is negative', () => {
        const accountId = '1223336'
        const command = new WithdrawMoneyCommand(accountId, -123)

        expect(() => {
            withdrawMoneyCommandHandler.handle(command);
        }).toThrow('Please enter valid amount for withdrwal');
    })

    it('should throw error if withdrawal amount is zero', () => {
        const accountId = '1223337'
        const command = new WithdrawMoneyCommand(accountId, 0)

        expect(() => {
            withdrawMoneyCommandHandler.handle(command);
        }).toThrow('Please enter valid amount for withdrwal');
    })
    it('should handle multiple withdrawals correctly', () => {
        const accountId = '1223338'
        
        withdrawMoneyCommandHandler.handle(new WithdrawMoneyCommand(accountId, 300));
        expect(getAccountBalanceQueryHandler.handle(new GetAccountBalanceQuery(accountId))).toBe(700)

        withdrawMoneyCommandHandler.handle(new WithdrawMoneyCommand(accountId, 250));
        expect(getAccountBalanceQueryHandler.handle(new GetAccountBalanceQuery(accountId))).toBe(450)

        withdrawMoneyCommandHandler.handle(new WithdrawMoneyCommand(accountId, 150));
        expect(getAccountBalanceQueryHandler.handle(new GetAccountBalanceQuery(accountId))).toBe(300)

        const events = eventStore.getEventsForAccount(accountId);
        expect(events.length).toBe(3);
    })
})
