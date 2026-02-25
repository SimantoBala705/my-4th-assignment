let incountList = [];
let recountList = [];


let total = document.getElementById('total');
let recount = document.getElementById('recount');
let incount = document.getElementById('incount');

const Allcards = document.getElementById('Allcards');
const mainContainer = document.querySelector('main')

const btnOne = document.getElementById('btn1');
const btnTwo = document.getElementById('btn2');
const btnThree = document.getElementById('btn3');

function calculate(){
    total.innerText = Allcards.children.length
    recount.innerText = recountList.length
    incount.innerText = incountList.length
}
 calculate()

function toggleStyle(id){
    btnOne.classList.remove('bg-blue-500', 'text-white')
    btnTwo.classList.remove('bg-blue-500', 'text-white')
    btnThree.classList.remove('bg-blue-500', 'text-white')

    btnOne.classList.add('bg-white', 'text-black')
    btnTwo.classList.add('bg-white', 'text-black')
    btnThree.classList.add('bg-white', 'text-black')

    const selected = document.getElementById(id)

    selected.classList.remove('bg-white', 'text-black')
    selected.classList.add('bg-blue-500','text-white')
}

mainContainer.addEventListener('click', function(event){
        const parentNode = event.target.parentNode.parentNode;
        const cardOne = parentNode.querySelector('.card-1').innerText
        const cardTwo = parentNode.querySelector('.card-2').innerText
        const cardThree = parentNode.querySelector('.card-3').innerText
        const status = parentNode.querySelector('.status').innerText
        const note = parentNode.querySelector('.note').innerText

        const jobInfo = {
            cardOne,
            cardTwo,
            cardThree,
            status,
            note
        }
})
