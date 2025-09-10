document.querySelector("#loginBtn").addEventListener("click",function(e){
    e.preventDefault();
    let user=document.querySelector('input[type="text"]').value;
    let pass=document.querySelector('input[type="password"]').value;
    if(user && pass){
        alert("Welcome " + user + "! Login Successful 🎉");
    }
    else{
        alert("Please enter username and password!");
    }
});