var dataURL = './Data.json';


function parseData(data) {
  var index = 0;
  for(var entry in list) {
    index++;
    displayItem(index, entry);
  }
}


function displayItem(index, entry) {
  var html = `
        <tr id="entry-${index}">
          <td><img src="${entry.icon}" alt="${entry.name}"></td>
          <td><h2>${entry.name}</h2></tr>
          <td><input type="text" name="code-${index}" value="" disabled></td>
          <td><progress name="time-${index}" value="0" max="30">0</progress></td>
        </tr>
`;
}


function displayStatus(message) {
  
}


function displayError(error) {
  
}


async function loadJSON(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    console.log(data);
    parseData(data);
  } catch (error) {
    console.error('Failed to load JSON:', error);
    displayError(error);
  }
}

loadJSON(dataURL);
