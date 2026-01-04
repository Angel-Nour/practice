let recipe = []  //все ингредиенты
document.querySelector('.add_btn').addEventListener('click', function () {
    let name = document.querySelector('.item_name')
    let count = document.querySelector('.item_count')
    let type = document.querySelector('.item_type')
    if (!name.value) {
        alert('Введите название ингредиента')
        return false
    }
    recipe.push({
        'name': name.value,
        'count': +count.value,
        'type': type.value
    })
    let result
    if (+count.value === 0) {
        result = `${name.value} - по вкусу`
    } else {
        result = `${name.value} - ${count.value} ${type.value}`
    }
    let div = document.createElement('div')
    div.innerHTML = `
    <div class="d-flex space_beetwen">
        <div>${result}</div>
        <button class="remove_btn" data-name="${name.value}">&times;</button>
    </div>
    `
    document.querySelector('.recipe').append(div)
    name.value = ""
    count.value = ""
})

// кнопка вычислить

document.querySelector('.result_btn').addEventListener("click", function () {
    document.querySelector('.result_new_recipe').innerHTML = ''
    let ratio_type = +document.querySelector('.item_ratio_type').value
    let ratio = +document.querySelector('.item_ratio').value
    if (!ratio) {
        alert('Введите натуральное число')
        return false
    }
    let new_recipe = []
    if (ratio_type === 1) {
        for (let i = 0; i < recipe.length; i++) {
            new_recipe.push({
                'name': recipe[i]['name'],
                'count': (+recipe[i]['count'] / ratio).toFixed(3),
                'type': recipe[i]['type']
            })
        }
    } else if (ratio_type === 2) {
        for (let i = 0; i < recipe.length; i++) {
            new_recipe.push({
                'name': recipe[i]['name'],
                'count': +recipe[i]['count'] * ratio,
                'type': recipe[i]['type']
            })
        }
    }
    for (let i = 0; i < new_recipe.length; i++) {
        let result
        if(+new_recipe[i]['count'] == 0) {
            result = 'по вкусу'
        } else {
            result = `${new_recipe[i]['count']} ${new_recipe[i]['type']}`
        }
        let div = document.createElement('div')
        div.innerHTML = `
        <div class='d-flex'>
            <div>${new_recipe[i]['name']} - ${result}</div>
        </div>
        `
        document.querySelector('.result_new_recipe').append(div)
    }
})


// изменить название рецепта

document.querySelector('.recipe_name').addEventListener("click", function () {
    let name = prompt("Введите название рецепта")
    if (name) {
        document.querySelector(".recipe_name").textContent = name
    }
})


//кнопка удаления 

document.querySelector('.recipe').addEventListener("click", function (e) {
    if (!e.target.dataset.name) {
        return false
    }
    e.target.closest('.d-flex').remove()
    for (let i = 0; i < recipe.length; i++) {
        if (recipe[i][name] == e.target.dataset.name) {
            recipe.splice(i, 1)
        }
    }
})

// скопировать рецепт

const copyButton = document.getElementById('copy_btn')

copyButton.addEventListener('click', () => {
    const textToCopy = document.querySelector('.copy').innerText

    navigator.clipboard.writeText(textToCopy)
        .then(() => {
            alert('Рецепт успешно скопирован!')
        })
        .catch(err => {
            console.error("Не удалось скопировать рецепт:", err)
        })
})

// Кнопки уменьшить и увеличить текст

const decreaseButton = document.getElementById('decreaseFont')
const increaseButton = document.getElementById('increaseFont')

function decreaseFontSize() {
    let currentFontSize = parseInt(window.getComputedStyle(document.body).fontSize);

    if (currentFontSize > 12) {
        document.body.style.fontSize = `${currentFontSize - 1}px`;
    }
}

function increaseFontSize() {
    let currentFontSize = parseInt(window.getComputedStyle(document.body).fontSize);

    if (currentFontSize < 16) {
        document.body.style.fontSize = `${currentFontSize + 1}px`;
    }
}

decreaseButton.addEventListener('click', decreaseFontSize);
increaseButton.addEventListener('click', increaseFontSize);