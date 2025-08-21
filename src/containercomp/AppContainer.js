import { debitAction, creditAction } from '../store/ReduxStore';
import AppRedux from '../presentionalcomp/AppRedux';
import { connect } from 'react-redux';


const mapStatetoProps = state => ({
    pAccountBalance: state.accountBalance
});
const mapDispatchToProps = {
    debit: debitAction,
    credit: creditAction
}
export default connect(mapStatetoProps, mapDispatchToProps)(AppRedux);
