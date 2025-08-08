 
 async function signup(){
    const username =document.getElementById("username").value
    const password =document.getElementById("userpassword").value

    try{
    const res =await axios.post("http://localhost:3000/signup",{
        username,password  }) 
     
        if (res.data.success) {
            alert("Signed up successfully!");
        } else {
            alert(res.data.message);
        }

    }

    catch (error) {
        alert("Something went wrong");
        console.error(error);
    }

      }
 async function signin(){
    const username =document.getElementById("username").value
    const password =document.getElementById("userpassword").value
    const textbox=document.getElementById("textbox");

    try{
    const res =await axios.post("http://localhost:3000/signin",{
        username,password
    }) 
        if(res.data.success){
         window.location.href="todopage.html"
         }
         else{
            textbox.innerText=res.data.message
         }
        }    
    catch(err){
           textbox.innerText="Something went wrong";
           console.log(err)

      }

}
 let divindex=1
 window.todolist=[] 

function add(){
    const div=document.querySelector(".parent");
    const todoinput=document.getElementById("todoinput").value;
    const newdiv=document.createElement("div")
    const newh=document.createElement("h3")
    const newbutton=document.createElement("button")

    newdiv.setAttribute("id", `div-${divindex}`); 
    newdiv.setAttribute("class", "divbox"); 
    newh.setAttribute("class", "hbox"); 
    newbutton.setAttribute("class", "deletebox"); 
    newbutton.setAttribute("onclick", `deletediv(${divindex})`)
    newbutton.innerHTML="delete"
    
    newh.textContent=todoinput
    div.appendChild(newdiv)
    newdiv.appendChild(newh)
    newdiv.appendChild(newbutton)
    todolist.push({todoinput})
    divindex=divindex+1;


}
  function deletediv(divindex){
    const div=document.querySelector(".parent");
    const addeddiv=document.getElementById(`div-${divindex}`)
    div.removeChild(addeddiv)

  }

  