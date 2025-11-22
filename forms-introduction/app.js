let form = document.getElementById('form');
// let username = document.getElementById('username');
// username.addEventListener('change',e=>{
//     e.preventDefault()
//     console.log(e.target.value)
// })
form.addEventListener('submit',e=>{
    e.preventDefault();
    let username = e.target[0].value;
    let name = e.target[0].value
    let password = e.target[0].value;
    let nameforPassword = e.target[1].value
    console.log(e.target.value);//undefined->we are targeting forms we are not targeting childrens
    console.log(e.target.name)//empty string
    console.log({username,password})
    console.log({name,nameforPassword})
})