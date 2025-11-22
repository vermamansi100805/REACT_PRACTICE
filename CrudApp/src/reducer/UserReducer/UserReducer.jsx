// const userReducer = (state,action) =>{
//     let {type,users,singleUser} = action;
//   switch(type){
//     case "FETCH":
//         return {
//             ...state,
//             users,
//             isLoading:false
//         }
//     case "SINGLE_USER":
    
//         return {
//             ...state,
//             singleUser,
//         }
//     default:
//         return {
//             state,
//         }
//   }
// }
// export default userReducer;

const userReducer = (state, action) => {
  switch (action.type) {
    case "FETCH":
      return {
        ...state,
        users: action.users,
        isLoading: false,
      };
    case "SINGLE_USER":
      return {
        ...state,
        singleUser: action.singleUser,
        isLoading: false,
      };
    default:
      return state;
  }
};

export default userReducer;
