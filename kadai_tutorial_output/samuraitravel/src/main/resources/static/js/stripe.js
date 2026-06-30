const stripe = Stripe('pk_test_51TmDiaQU6sJSufQNSHcHGFhyxTPYmoUNAmGPjaP1OEHjM2nsth9PCzijc9u7gOD93ibHpTRDDfHlJ8MrLNMpUScu00USjcSl9J');
const paymentButton = document.querySelector('#paymentButton');

paymentButton.addEventListener('click', () => {
 stripe.redirectToCheckout({
   sessionId: sessionId
 })
});