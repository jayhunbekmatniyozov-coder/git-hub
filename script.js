let ismM = document.getElementById('name')
let kasbM = document.getElementById('profession')
let rasmM = document.getElementById('imgUrl')
let form = document.querySelector('form')
let kardlar = document.getElementById('cards')

form.addEventListener('submit', (e) => {
    e.preventDefault()

    let ismQiymati = ismM.value.trim('')
    let kasbQiymati = kasbM.value.trim('')
    let rasmQiymati = rasmM.value.trim('')

    let profil = document.createElement('div')
    profil.classList.add('profil')

    profil.innerHTML = `
        <img src="${rasmQiymati}" alt="${ismQiymati}">
        <h2>${ismQiymati}</h2>
        <p>${kasbQiymati}</p>
    `

    kardlar.append(profil)

    ismM.value = ''
    kasbM.value = ''
    rasmM.value = ''
})