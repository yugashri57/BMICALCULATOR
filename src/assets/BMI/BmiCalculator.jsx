import { useState } from 'react';
import normal from "../normal.jpg";
import obese from "../obese1.jpg";
import underweight from "../underweight.jpg";
import "./CalBmi.css";

function BmiCalculator() {
    const[name,setName]=useState("");
    const[weight,setWeight]=useState("");
    const[height,setHeight]=useState("");
    const[bmi,setBmi]=useState(null);
    const[category,setCategory]=useState("");
    const[showForm,setshowForm]=useState(true);
    const[image,setImage]=useState("")
    const [heightUnit, setHeightUnit] = useState("cm");
    const [weightUnit, setWeightUnit] = useState("kg");


    const handleSubmit=()=>{
      if(!name||!weight||!height){
        alert("please fill all fields");
        return;
      }
      let finalWeight=Number(weight);
      let finalHeight=Number(height);
      if(weightUnit==="lb"){
        finalWeight=finalWeight*0.453592;
      }
      if(heightUnit==="cm"){
        finalHeight=finalHeight/100;
      }
      const result=finalWeight/(finalHeight*finalHeight);
      const finalBMI=result.toFixed(2);
      setBmi(finalBMI);
      if(result<18.5){
        setCategory("underweight");
        setImage(underweight);
        
      }
      else if(result>=18.5 && result<25){
        setCategory("normal weight");
        setImage(normal);
      }
      else{
        setCategory("obese");
        setImage(obese);
      }
      setshowForm(false);

    };
    const resetForm=()=>{
      setName("");
      setWeight("");
      setHeight("");
      setBmi(null);
      setCategory("");
      setshowForm(true);
      setImage("");
      setHeightUnit("cm");
      setWeightUnit("kg");
    };
 
  return (
    <div className="container">
      
      <h3>BMI CALCULATOR </h3>
      {showForm &&(
        <div>
      <label>Name: </label>
      <input type="text" placeholder='enter your name' value={name} onChange={(e)=>setName(e.target.value)}/><br></br><br></br>
      <label>Weight: </label>
      <input type="number" placeholder='enter your weight'value={weight} onChange={(e)=>setWeight(e.target.value)}/>
      <select value={weightUnit} onChange={(e)=>setWeightUnit(e.target.value)}>
      <option value="kg">Kilograms</option>
      <option value="lb">Pounds</option>
      </select>
      <br></br><br></br>
      <label>Height: </label>
      <input type="number" placeholder='enter your height' value={height} onChange={(e)=>setHeight(e.target.value)}/>
      <select value={heightUnit} onChange={(e)=>setHeightUnit(e.target.value)}>
        <option value="cm">centimeters</option>
        <option value="m">meters</option>
      </select>
      <br></br><br></br>
      <button type="submit" onClick={handleSubmit}>Calculate BMI</button>
      </div>
      )}
      {!showForm&&(  
      <div><h3>Name:{name}</h3>
      <h3>{name}'s BMI is {bmi}</h3>
      <img src={image} alt="result" width="200"></img>
      <h3 className='st'>you are {category}</h3><br></br>
      <button onClick={resetForm}>Reset form</button>

      </div>
      )}
    </div>
  )
}
export default BmiCalculator