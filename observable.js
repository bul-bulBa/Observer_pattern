
export const createObservable = () => {
    let observers = []

    return {
        toggleSubscribe: (observerName, observerComponent) => {
            const isHere = observers.find(o => o.name === observerName)

            if(isHere) observers = observers.filter(o => o.name !== observerName)
            else observers.push({name: observerName, field: observerComponent})
            return isHere
        },
        notify: (text) => observers.forEach(o => {
            o.field.innerHTML = text
        })
    }
}