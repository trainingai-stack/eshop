import store from './index'
const createSlice = (slice) => {


    const actions = {}
    const reducers={}
    for (let key in slice.reducers){
        actions[key] = (payload) => ({
            type: key,
            nameSpace: slice.name,
            payload: payload
        })
        reducers[key] = (state, action) => {
            slice.reducers[key](state, action)
        }
    }

    


    return {
        actions:actions,
        reducer:{
            reducers:reducers,
            initialState: slice.initialState
        }
    }
}

const createStore = (reducers) => {
    store.load(reducers.reducer)
}

export {
    createSlice,
    createStore
}