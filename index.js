let spending = [
  {
    name: "Sarapan",
    price: 10000
  },
  {
    name: "Kopi",
    price: 2000
  },
  {
    name: "Pulsa Listrik",
    price: 200000
  }
]


// Cara Tradisional
{ 
  const addNewSpending = function(array, name, price) {
    array = [
      ...array, { name, price }
    ]
  
    console.log(array)
  }

  const displayCurrentSpending = function(array) {
    console.log(`-------------------------`)
    console.log(`Name / Price`)
    console.log(`-------------------------`)
    for (let i = 0; i < array.length; i++) {
      console.log(`${array[i].name} / ${array[i].price}`)
    }
    console.log(`-------------------------`)
  }
  
  const totalSpending = function(array) {
    let total = 0 
    for (let i = 0; i < array.length; i++) {
      total += array[i].price     
    }
  
    console.log(total)
  }

  displayCurrentSpending(spending)
  addNewSpending(spending, "Snack", 5000)
  totalSpending(spending)
}

// Dengan Built-in Function
{ 
  const addNewSpending = function(array, name, price) {
    array.push({
      name, price
    })
    console.log(array)
  }

  const displayCurrentSpending = function(array) {
    console.log(`|-----------------------------------|`)
    console.log(`| Name            | Price           |`)
    console.log(`|-----------------------------------|`)
    array.forEach(element => {
      const formatName = element.name.padEnd(15, " ")
      const formatPrice = element.price.toString().padEnd(13, " ")
      console.log(`| ${formatName} | Rp${formatPrice} |`)
    });
    console.log(`|-----------------------------------|`)
  }
  
  const totalSpending = function(array) {
    const total = array.reduce((accumulator, currentValue) => {
      return accumulator + currentValue.price
    }, 0)
    console.log(total)
  }
  
  displayCurrentSpending(spending)
  addNewSpending(spending, "Snack", 5000)
  totalSpending(spending)
}