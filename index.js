document.addEventListener("DOMContentLoaded", function(){
    const searchbtn = document.getElementById("search-btn");
    const usernameinput = document.getElementById("userinput");
    const statscont = document.querySelector(".stats");
    const easyprogress = document.querySelector(".easy-progress");
    const mediumprogress = document.querySelector(".medium-progress");
    const hardprogress = document.querySelector(".hard-progress");
    const easyLabel = document.getElementById("easy-level");
    const mediumLabel = document.getElementById("medium-level");
    const hardLabel = document.getElementById("hard-level");
    const cardstatscont = document.querySelector(".stats-card");
// return true or false based on username validation
    function validateUsername(username) {
        if (username.trim() === "") {
            alert("Username cannot be empty.");
            return false;
        }
        const regex = /^[a-zA-Z0-9_-]{1,31}$/;
        const ismatch = regex.test(username);
        if (!ismatch) {
            alert("Invalid username, please follow all rules");
            return false;
        }
        return ismatch;
    }
    async function fetchuserdetails(username) {

        const url = `https://leetcode-stats-api.herokuapp.com/${username}`;
        try {
            searchbtn.textContent = "Searching...";
            searchbtn.disabled = true;
            const response = await fetch(url);
            //instead of this we can also write our own post and get requeest using fetch api however leetcode does not accept request from other websites down one  does not work currently
            // const proxyUrl = "https://cors-anywhere.herokuapp.com/";
            // const targeturl = "https://leetcode.com/graphql/";
            // const myheader = new Headers();
            // myheader.append("Content-Type", "application/json");
            // const graphql = JSON.stringify({
            //     query: "\n querySessionProgress($username:String!) {\n all QuestionsCount{\n difficulty\n count\n }\n matchedUser(username:$username) {\n submitStats}\n  acSubmissionNum \n totalSubmissionNu,{\n difficulty\n  count\n submisssions\n  }\n }\n  }\n}\n   ",
            //     variables: { "username": `${username}` }
            // })
            // const requestoptions = {
            //     method: "POST",
            //     headers: myheader,
            //     body: graphql,
            //     redirect: "follow"
            // };
            // const response = await fetch(proxyUrl+targeturl, requestoptions);
            if (!response.ok) {
                throw new Error("Unable to fetch the user details");
            }
            const data = await response.json();
            console.log(data);
            displayuserdata(data);
        } catch (error) {
            statscont.innerHTML = `<p>No Data found</p>`
        }
        finally {
            searchbtn.textContent = "Search";
            searchbtn.disabled = false;
        }

    }
    function displayuserdata(data) {
        const easycount = data.easySolved;
        const mediumcount = data.mediumSolved;
        const hardcount = data.hardSolved;
        const totalcount = data.totalSolved;

        const totaleasy = data.totalEasy;
        const totalmedium = data.totalMedium;
        const totalhard = data.totalHard;
        const totalques = data.totalQuestions;
        
        const easypercent = (easycount / totaleasy) * 100;
        const mediumpercent = (mediumcount / totalmedium) * 100;
        const hardpercent = (hardcount / totalhard) * 100;

        easyprogress.style.setProperty("--progress-degree", `${easypercent}%`);
        easyLabel.textContent = `${easycount}/${totaleasy}`;

        mediumprogress.style.setProperty("--progress-degree", `${mediumpercent}%`);
        mediumLabel.textContent = `${mediumcount}/${totalmedium}`;

        hardprogress.style.setProperty("--progress-degree", `${hardpercent}%`)
        hardLabel.textContent = `${hardcount}/${totalhard}`;

        const carddata = [
            // {label:"Overall Submissions",value:data.}
        ]

    }
    searchbtn.addEventListener("click", function () {
        const username = usernameinput.value;
        if (validateUsername(username)) {
            fetchuserdetails(username);
        }
        
    })
})