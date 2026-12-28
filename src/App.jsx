import { useState, useEffect } from 'react'

function App() {

  const [data, setData]=useState(()=>{return(JSON.parse(localStorage.getItem('data'))||[])});
  const [description, setDescription] = useState("")
  const [amount, setAmount] = useState("");
  const [categories, setCategories] = useState("Income");
  const [error, setError] = useState('');
  const [search, setSearch]=useState("");
  const [enter, setEnter]=useState()

useEffect(()=>{
  localStorage.setItem("data", JSON.stringify(data))
},[data]);

  function settingData(){
    if(description.trim('')===''||amount==='0'){
      setError('enter amount or description, thank you');
      return;
    }
    setError('')
    const mapper={
      id: Date.now(),
      date: new Date().toDateString(),
      description:description,
      amount:Number(amount),
      categories:categories,
    };
    setData((prev)=>[...prev,mapper]);
    console.log(data);
    setAmount(0);
    setDescription('');
    setCategories('Income')
  };

  function deleter(id){
    setData((prev)=>prev.filter((item)=>item.id !== id))
  }
  
  const expenses = data.filter((item)=>item.categories==='Expenses').reduce((sum,items)=>sum + items.amount,0);

  const income = data.filter((item)=>item.categories==='Income').reduce((sum,items)=>sum + items.amount,0);

  const gift = data.filter((item)=>item.categories==='Gift').reduce((sum,items)=>sum + items.amount,0);

  const total = income+gift - expenses;
  
  const result = data.filter((item)=>item.description.toLowerCase().includes(search.toLowerCase()));
  


 
  
  return (
    <>
    <h1>EXPENSES TRACKER</h1>
    <div>
      <h2>Total: {total}</h2>
      <h3>Income: {(income).toLocaleString()} | Expenses: {(expenses).toLocaleString()} | Gift: {gift}</h3>
      <br />
      <input type="text" 
      placeholder='search'
      value={search}
      onChange={(e)=>{setSearch(e.target.value)
      }}/>
    </div>
    <div>
      <input type="text" 
      placeholder='description' style={{margin:'5px'}}
      value={description}
      onChange={(e)=>{setDescription(e.target.value)}}/>
      
      <input type="number"
      placeholder='amount'
      value={amount}
      onChange={(e)=>setAmount(e.target.value)}/>

      <select value={categories} name="" onChange={(e)=>setCategories(e.target.value)}>
        <option value="Income">Income</option>
        <option value="Expenses">Expenses</option>
        <option value = "Gift">Gift</option>
      </select>

      <button onClick={(e)=>{settingData(), setEnter(e.target)}}>Enter</button>
    </div>
    <div>
      {result.map((item)=>{return(
        <div key={item.id}>
          <b>Date</b>: {item.date}<br></br> 
          <b>Description</b>: {item.description}<br></br>
          <b>Amount</b>: {(item.amount).toLocaleString()}<br></br>
          <b>Categories</b>: {item.categories} <button onClick={()=>deleter(item.id)}>Delete</button><br /> <br />
        </div>)
      })}
    </div>
    <div>
      {error}
    </div>
   
    
    </>
  )
}

export default App
