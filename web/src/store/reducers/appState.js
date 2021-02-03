const defaultState = {
  loadingButton: null
}

const appState = (state = defaultState, action) => {
  const { payload, type } = action

  switch (type) {
    case 'LOADING_BUTTON':
      return {
        ...state,
        loadingButton: payload
      }

    case 'HANDLE_RES':
      return {
        ...state,
        errRes: {
          err: payload.err ? payload.err : null,
          res: payload.res ? payload.res : null
        }
      }

    case 'HANDLE_HELP':
      return {
        ...state,
        helpVisible: payload
      }

    case 'LOGOUT':
      return defaultState

    default:
      return state
  }
}

export default appState
