import { createStore, combineReducers } from 'redux';

const initialBankState = {
    accountBalance: 10000
};


export const debitAction = (amt) => ({
    type: 'DEBIT',
    amt

});

export const creditAction = (amt) => ({
    type: 'CREDIT',
    amt

});

export const accountReducer = (initialState = initialBankState.accountBalance, action) => {
    switch (action.type) {
        case 'DEBIT':
            let newDebBal = initialState - action.amt;
            return newDebBal;
        case 'CREDIT':
            let newCredBal = initialState + (-(-action.amt));
            return newCredBal;
        default:
            return initialState;

    }

};
export const bankReducers = combineReducers({ accountBalance: accountReducer });
function configureStore() {
    const store = createStore(bankReducers, initialBankState);
    return store;
}
export const bankStore = configureStore();





