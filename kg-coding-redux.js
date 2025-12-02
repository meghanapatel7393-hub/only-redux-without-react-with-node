const redux = require('redux');
const initialValue = { counter: 0 };
const reducer = (store=initialValue,action) =>{

  let newStore = store;
  if(action.type === 'INCREMENT'){
    newStore = {
      counter: store.counter + 1
    }
  }
  else if(action.type === 'DECREMENT'){
    newStore = {
      counter: store.counter - 1
    }
  }else if(action.type === 'ADDITION'){
    newStore = {
      counter: store.counter + action.payload.number
    }
  }
  return newStore;
}

const store=redux.createStore(reducer);

const subscribe = () =>{

  const state = store.getState();
  console.log(state);

}
store.subscribe(subscribe);

// const subscribe = store.subscribe(() => console.log(store.getState()));

store.dispatch({
  type:'INCREMENT'
});
store.dispatch({
  type:'DECREMENT'
});
store.dispatch({
  type:'INCREMENT'
});
store.dispatch({
  type:'ADDITION',
  payload:{number:7}
});
store.dispatch({
  type:'DECREMENT'
});