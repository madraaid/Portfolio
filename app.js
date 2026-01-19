const sections = document.querySelectorAll('.section'); //selects all sections with class 'section' in index
const sectBtns = document.querySelectorAll('.controls'); //selects all control buttons with class 'controls' in index
const sectBtn = document.querySelectorAll('.control'); //selects the controls class in index.html
const allSections = document.querySelector('.main-content'); //selects main content class in index.html

function PageTransitions(){
//button click active class
for(let i = 0; i < sectBtn.length; i++){
    sectBtn[i].addEventListener('click', function(){
        let currentBtn = document.querySelectorAll('.active-btn');
        currentBtn[0].classList = currentBtn[0].className.replace('active-btn', '');
        this.classList.add('active-btn')
     })
   }

//sections active class
allSections.addEventListener('click', (e) =>{
    const id = e.target.dataset.id;
    if(id){
        //remove selected from the other buttons
        sectBtns.forEach((btn) =>{
            btn.classList.remove('active')
        })
        e.target.classList.add('active')
        //hide other sections   
        sections.forEach((section) =>{
            section.classList.remove('active')
        })
        const element = document.getElementById(id);
        element.classList.add('active');
    }
})
}



PageTransitions();