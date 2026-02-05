function fetchPostData(){
    return new Promise((resolve) =>{
        setTimeout(() => {
resolve("Post Data fetched")
        },2000)
    })
}

function fetchCommentData(){
    return new Promise((resolve) => {
        setTimeout(() => {
resolve("Comment Data fetched.")
        },3000)
    })
}

async function getBlogData() {
    try {
        console.log("Fetching blog data...");
        const postData = await fetchPostData();
        const commentData = await fetchCommentData();
        console.log(postData);
        console.log(commentData);
        console.log("Blog data fetched successfully...");
        
    } catch (error) {
        console.log("Error fetching bolg data", error);
        
    }
}
getBlogData();