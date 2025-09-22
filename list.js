const input = document.getElementById("input");
const addButton = document.getElementById("addButton");
    const list = document.getElementById("list");

// Function to add a new item
addButton.addEventListener("click", function () {
    const itemName = input.value.trim();
    if (itemName === '') {
        alert('Please enter an item!');
        return;
    }

    const listItem = document.createElement('li');
    const itemTextSpan = document.createElement('span');
    itemTextSpan.textContent = itemName;

    const actionsDiv = document.createElement('div');
    actionsDiv.classList.add('item-actions');

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => editItem(listItem, itemTextSpan, editBtn));

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete');
    deleteBtn.addEventListener('click', () => listItem.remove());

    actionsDiv.appendChild(editBtn);
    actionsDiv.appendChild(deleteBtn);

    listItem.appendChild(itemTextSpan);
    listItem.appendChild(actionsDiv);
    list.appendChild(listItem);

    input.value = ''; // Clear the input field
});