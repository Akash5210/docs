import { useEffect, useState } from "react";
import ConfirmDialog from "./CofirmDialog";

function Homepage({ personDetails }) {
    const [personsData, setPersonsData] = useState([]);                 // to store the person details in the state
    const [tempPersonData, setTempPersonData] = useState({});           // to store the temporary person details while adding a new person
    const [isDialogModalDisplay, setIsDialogModalDisplay] = useState(false);
    const [selectedPerson, setSelectedPerson] = useState(null);
    const [primaryBtnType, setPrimaryBtnType] = useState("Add");

    useEffect(()=>{
        setPersonsData(personDetails)
    }, [personDetails])

    const handleFieldChange = (e) => {
        const form = e.target;
        // console.log(form.id, form.value, form.name)
        if(form.type === "radio"){
            setTempPersonData(prev => ({...prev, gender: form.value}))
        }
        setTempPersonData(prev => ({...prev, [form.id]: form.value.trim()}))
    }
    
    const handleSubmit = (e) => {
        e.preventDefault();
        if(primaryBtnType === "Update"){
          const updatedPersonData = personsData.map(item => {
            if(item.id == tempPersonData.id){
              return tempPersonData;
            }else return item;
          })
          console.log(updatedPersonData);
          setPersonsData(updatedPersonData);
        } else {
          const dataWithId = { ...tempPersonData, id: Date.now() };
          console.log(dataWithId);
          setPersonsData(prev => [...prev, dataWithId]);
        }
        setPrimaryBtnType("Add")
        setTempPersonData({});
    }

    const editPerson = (idx, primaryBtnTxt) => {
      setPrimaryBtnType(primaryBtnTxt);
      const personObj = personsData.find(item => item.id == idx)
      console.log(personObj);
      setTempPersonData(personObj)
    }
    const deletePerson = () => {
        if (selectedPerson) {
            setPersonsData(prev => prev.filter(person => person.id !== selectedPerson.id));
            setIsDialogModalDisplay(false);
            setSelectedPerson(null);
        }
    }
    
    const handleDialogModel = (isVisible, person = null) => {
        setIsDialogModalDisplay(isVisible);
        setSelectedPerson(person);
    }
  return (
    <>
    <div className="m-8">
        <form className="border my-8 p-6" onSubmit={handleSubmit}>
            <div className="mb-4">
                <label htmlFor="firstName">Name: </label>
                <input onChange={handleFieldChange} value={tempPersonData.firstName || ""} id="firstName" placeholder="Firstname" />
            </div>
            <div>
                <label htmlFor="age">Age: </label>
                <input onChange={handleFieldChange} value={tempPersonData.age || ""} id="age" type="number" placeholder="e.g. 25" />
            </div>
            <div>
                <label htmlFor="gender">Gender: </label>
                <label><input checked={tempPersonData.gender === "male"} onChange={handleFieldChange} id="male" value="male" type="radio" /> Male</label>
                <label><input checked={tempPersonData.gender === "female"} onChange={handleFieldChange} id="female" value="female" type="radio" /> Female</label>
            </div>
            <div>
                <label htmlFor="weight">Weight: </label>
                <input onChange={handleFieldChange} value={tempPersonData.weight || ""} id="weight" placeholder="e.g. 60" />
            </div>
            <div>
                <label htmlFor="email">Email: </label>
                <input onChange={handleFieldChange} value={tempPersonData.email || ""} id="email" type="email" placeholder="xyz@domain.com" />
            </div>
            <button type="submit" className="text-white w-30 px-4 bg-green-400 hover:bg-green-600 cursor-pointer">{primaryBtnType}</button>
            <button type="button" onClick={() => setTempPersonData({})} className="text-white w-30 bg-blue-400 hover:bg-blue-600 cursor-pointer">Reset</button>
        </form>
    </div>
    <div className="w-full h-screen flex flex-col">
      {personsData.length <= 0 ? (
        "No Data Found"
      ) : (
        <table className="border-collapse border border-gray-400">
          <caption className="caption-top mb-4">
            Table 1: Students of the Oxford University.
          </caption>
          <thead>
            <tr>
              <th className="border border-gray-300 p-5">Name</th>
              <th className="border border-gray-300">Age</th>
              <th className="border border-gray-300">Gender</th>
              <th className="border border-gray-300">Weight</th>
              <th className="border border-gray-300">Email</th>
              <th className="border border-gray-300">Actions</th>
            </tr>
          </thead>
          <tbody>
            {personsData.map((person, idx) => {
              return (
                <tr key={idx}>
                  <td className="border border-gray-300">
                    {person.firstName}
                  </td>
                  <td className="border border-gray-300">{person.age}</td>
                  <td className="border border-gray-300">{person.gender}</td>
                  <td className="border border-gray-300">{person.weight}</td>
                  <td className="border border-gray-300">{person.email}</td>
                  <td className=" w-30">
                    <button style={{ marginRight: "5px" }} onClick={() =>editPerson(person.id, "Update")} className="text-white w-10 px-4 bg-green-400 hover:bg-green-600 cursor-pointer">
                      Edit
                    </button>
                    <button onClick={() => handleDialogModel(true, person)} className="text-white w-15 bg-red-400 hover:bg-red-600 cursor-pointer">Delete</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
    {isDialogModalDisplay && (
      <ConfirmDialog deletePerson={deletePerson} handleDialogModel={handleDialogModel} selectedPerson={selectedPerson} />
    )}
    </>
  );
}

export default Homepage;
