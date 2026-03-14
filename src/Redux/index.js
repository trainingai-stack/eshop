import { useState } from'react'

class Store {
    constructor() {
        this.state = {}
        this.listeners = []
        
    }


    load(reducers) {
        
        for (let key in reducers) {
            this.state[key] = reducers[key].initialState;
            this.reducers={...this.reducers,...reducers[key].reducers}
        }
    }

    callback() {
        this.listeners.forEach(listener => listener(this.state))
    }

    subscribe(callback) {
        this.listeners = [...this.listeners, callback]
    }

    dispatch(action) {
        this.reducers[action.type](this.state[action.nameSpace], {type: action.type, payload: action.payload})
        this.callback()
    }

}



const store=new Store()

const useDispatch = (action) => {
    store.dispatch(action)
}

const useSelector = (callback) => { 
    const [state, setState] = useState(callback(store.state))
    store.subscribe((state)=>{
        const targetState = callback(state)
        setState(targetState)
    })
    return state
}



export {
    useSelector,
    useDispatch
}

export default store