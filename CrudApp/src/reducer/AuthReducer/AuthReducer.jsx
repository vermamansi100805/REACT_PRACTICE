const authReducer = (state,action) =>{
  let {type,payload} = action;
  switch(type){
    case "SIGNUP":
        return {
            ...state,
            payload,
            isLoading:false,
        }
  }
}
export default authReducer;