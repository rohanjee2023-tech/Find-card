const users = [
  {
    name: "Priya Sharma",
    pic: "https://images.unsplash.com/photo-1766228477877-012403fad844?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDl8fHxlbnwwfHx8fHw%3D",
    bio: "Lorem ipsum dolor sit elit. Molestiae dignissimos placeat, voluptate saepe voluptatum quisquam.",
  },
  {
    name: "Kiara Mehta",
    pic: "https://i.pinimg.com/736x/1f/2f/85/1f2f856bf3a020ed8ee9ecb3306ae074.jpg",
    bio: "main character energy 🖋 | coffee > everything ☕✨",
  },
  {
    name: "Amisha Oberoi",
    pic: "https://i.pinimg.com/736x/23/48/7e/23487ef1268cfe017047a0640318c0d0.jpg",
    bio: "walking through dreams in doc martens ☁️🖤 | late night thinker",
  },
  {
  name: "Ojin Oklawa",
  pic: "https://i.pinimg.com/736x/01/be/94/01be94b0b5bf03a50b5d6c4bfec78063.jpg",
  bio: "too glam to give a damn 💅 | filter free soul",
},
{
  name: "Diya Bansal",
  pic: "https://i.pinimg.com/736x/74/b0/67/74b067e6c5ece09d99f68c42c5f6754e.jpg",
  bio: "a little chaos, a lot of art 🎨✨ | just vibes",
},
{
  name: "Tanay Rawat",
  pic: "https://i.pinimg.com/736x/9b/78/b9/9b78b95425278ee37e88869b8c5fb2c6.jpg",
  bio: "don't text, just vibe 🌚 | soft heart, sharp mind",
},{
  name: "Mohit Chhabra",
  pic: "https://i.pinimg.com/736x/22/8b/cf/228bcf5a0800f813cd1744d4ccbf01ea.jpg",
  bio: "aesthetic overload 📸🧿 | living in lowercase",
},
];

//saare user show karna
//filter karna har baar input karne pe
//show karna filtered users

const main = document.querySelector("#main");

const cards=document.querySelector("#cards");
function showUsers(arr){ 
    arr.forEach(function(user){
        const card=document.createElement("div");
        card.classList.add("card");

        const img=document.createElement("img");
        img.src=user.pic;
        img.classList.add("bg-img");

        const blurr=document.createElement("div");
        blurr.style.backgroundImage=`url(${user.pic})`;
        blurr.classList.add("blurr");

        const content=document.createElement("div");
        content.classList.add("content");

        const heading=document.createElement("h3");
        heading.textContent=user.name;

        const para=document.createElement("p");
        para.textContent=user.bio;

        content.appendChild(heading);
        content.appendChild(para);

        card.appendChild(img);
        card.appendChild(blurr);
        card.appendChild(content);

        cards.appendChild(card);

    });

};

showUsers(users);

let inp = document.querySelector(".inp");
let timer;
const noResult = document.querySelector("#no-result");

inp.addEventListener("input", function () {

  clearTimeout(timer);

  timer = setTimeout(() => {

    let search = inp.value.toLocaleLowerCase().trim();

    let newUsers = users.filter((user) => {
      return user.name.toLocaleLowerCase().startsWith(search);
    });

    cards.innerHTML = "";

    if (newUsers.length === 0) {
      noResult.style.display = "block";   // show message
    } else {
      noResult.style.display = "none";    // hide message
      showUsers(newUsers);
    }

  }, 300);
});
