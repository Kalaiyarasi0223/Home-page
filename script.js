function welcome()
{
    alert("Welcome to My Website!");
}

function searchWebsite()
{
    let text=document.getElementById("search").value;

    if(text=="")
    {
        alert("Please enter a search keyword.");
    }
    else
    {
        alert("You searched for : "+text);
    }
}