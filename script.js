const api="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" ;

const inp = document.getElementById('inp') ;
const images = document.getElementById('images') ;
//the request we send to openAi
const getImages = async () =>  {

    if(!inp.value) {
        alert("Please enter a prompt") ;
        return ;
    }

    const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(inp.value)}`;
    
     document.getElementById("generatedImage").src = imageUrl;
     console.log(imageUrl) ;

}