export const movieReducer = (state, action) => {
  switch (action.type) {
    case 'SET_MOVIES':
      return { ...state, movies: action.payload, loading: false };
      
    case 'SET_LOADING':
      return { ...state, loading: true };
      
    default:
      return state;
  }
};