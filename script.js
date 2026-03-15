const bookTitleInput=document.getElementById('title')
const bookAuthorInput=document.getElementById('author')
const addBookBtn=document.getElementById('AddBook')
const booksDiv=document.getElementById('Books')
const TotalBooks=document.getElementById('totalBooksSpan')
const booksRead=document.getElementById('booksReadSpan')

// console.log(bookTitleInput,bookAuthorInput,addBookBtn)
let books=[
    {
        id:1,
        coverImageUrl:'images/MaryHail.jpeg',
        Title:"Project Hall Mary",
        Author:"Andy Weir",
        Status:"READ"
    },
    {
        id:2,
        coverImageUrl:'images/june.webp',
        Title:"Dune",
        Author:"Frenk Herbert",
        Status:"NOT READ"
    },
    {
        id:3,
        coverImageUrl:'images/MaryHail.jpeg',
        Title:"Project Hall Mary",
        Author:"Andy Weir",
        Status:"NOT READ"
    },
    {
        id:4,
        coverImageUrl:'images/MaryHail.jpeg',
        Title:"Project Hall Mary",
        Author:"Andy Weir",
        Status:"NOT READ"
    },
    {
        id:5,
        coverImageUrl:'images/MaryHail.jpeg',
        Title:"Project Hall Mary",
        Author:"Andy Weir",
        Status:"NOT READ"
    },
    {
        id:6,
        coverImageUrl:'images/MaryHail.jpeg',
        Title:"Project Hall Mary",
        Author:"Andy Weir",
        Status:"NOT READ"
    },
    {
        id:7,
        coverImageUrl:'images/MaryHail.jpeg',
        Title:"Project Hall Mary",
        Author:"Andy Weir",
        Status:"NOT READ"
    },
    {
        id:8,
        coverImageUrl:'images/MaryHail.jpeg',
        Title:"Project Hall Mary",
        Author:"Andy Weir",
        Status:"NOT READ"
    }
]

const renderUi= () => {
    booksDiv.innerHTML=""
    TotalBooks.innerHTML=`${books.length}`
    read=0
    books.forEach((item) => {
        const BookCard=`<div class="book-card" class="${item.Status =="READ" ? "borderGreen" : ""}"><div class="image-container"><img src="${item.coverImageUrl}" alt="Not Available" /></div><section class="book-info"><h2>${item.Title}</h2><p><i>By ${item.Author}</i></p>Status:<p class="${item.Status =="READ" ? "read" : "notRead"}">${item.Status}</p></section> <section class="btns"><button id="markAsRead" data-id="${item.id}">Mark As Read</button><button id="deleteBtn" data-id="${item.id}">Delete</button></section></div>`
        booksDiv.innerHTML+=BookCard
        if(item.Status=="READ"){
            read+=1
        }
    })
    booksRead.innerHTML=read
    booksDiv.style.gap=`20px`
    booksDiv.style.display="grid"
    booksDiv.style.gridTemplateColumns="repeat(auto-fit,minmax(250px,1fr))"
}
renderUi()

booksDiv.addEventListener('click',(e) => {
    e.preventDefault()
    if(e.target.id==="markAsRead"){
        console.log("click")
        index=e.target.dataset.id
        books[index-1].Status="READ"
        renderUi()
    }
    if(e.target.id==="deleteBtn"){
        console.log("click")
        index=Number(e.target.dataset.id)
        books=books.filter((item)=>item.id !== index)
        console.log(books)
        renderUi()
    }
})