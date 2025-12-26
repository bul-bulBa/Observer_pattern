
export const state = () => {
    let text = ''

    return {
        setText: (newText) => { text = newText },
        getText: () => text
    }
}