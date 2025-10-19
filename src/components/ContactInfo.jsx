import React, { useEffect, useState } from "react";
import { Button, Checkbox, Label, TextInput } from "flowbite-react";
import ContactList from "./ContactList";
import Swal from "sweetalert2";
import { ToastContainer, toast } from 'react-toastify';
import axios from "axios";

const ContactInfo = () => {
  let [enquiryList, setEnquiryList] = useState([])// to view data on UI (GET)
  let [formData,setFormData] = useState({
    firstName:'',
    lastName:'',
    phone:'',
    title:''
  })

  let saveEnquiry = (e) =>{
  //  ....start.....update data............(PUT)..............
    e.preventDefault() 
    if(formData._id){
      axios.put(`http://localhost:8020/api/website/contact/update/${formData._id}`,formData)
      .then((res) =>{
        toast.success("Enquiry updated successfully!")
        setFormData({
          firstName:'',
          lastName:'',
          phone:'',
          title:'',
          _id:''
        })
        getAllEnquiries()
      })
    }
  //  ....end.....update data............(PUT)..............


  //............start.........save data.......(POST)...............
    else{
    axios.post("http://localhost:8020/api/website/contact/insert",formData)
    .then((res) =>{
      console.log(res.data);
      toast.success("Saved successfully!")
      setFormData({
        firstName:'',
        lastName:'',
        phone:'',
        title:''
      })
      getAllEnquiries(); // i will bring the data without refreshing the page 
    })
    }

  }

  let getValue = (e) =>{
    let inputName = e.target.name
    let inputValue = e.target.value
    console.log(inputValue);
    
    let oldData = {...formData}

    oldData[inputName] = inputValue;
    setFormData(oldData)
  }
  //...............end...........save data.....(POST)...............


  //........start......view data.........(GET)................
  let getAllEnquiries = () =>{
    axios.get('http://localhost:8020/api/website/contact/view')
    .then((res) =>{
      return res.data
    })
    .then((finalData) =>{
      if(finalData.status){
        setEnquiryList(finalData.enquiryList)
      }
    })
  }

  useEffect(() =>{
    getAllEnquiries();
  },[])
  //........end......view data.........(GET)..................


   return (
    <div className="bg-[#09090B] w-[100%] h-auto border border-black">
      <ToastContainer/>
      <h1 className="text-[2rem] text-[#F5F6F6] font-bold text-center p-2 font-heading">Contact Manager</h1>
      <div className="flex gap-2 m-2 max-md:flex-col  ">
        <form  onSubmit={saveEnquiry} className="flex flex-col gap-4 w-[25%] h-[81vh] p-3 bg-[#98c1d9] rounded-2xl font-bold font-text max-md:w-[97%] mx-auto">
          <h1 className='text-[1.3rem] font-bold text-center font-sub-headings'>Contact Information</h1>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="firstName " className="font-bold text-[1rem] font-text">First Name:</Label>
            </div>
            <TextInput
              onChange={getValue}
              value={formData.firstName}
              id="firstName"
              type="text"
              name = "firstName"
              placeholder="Enter First Name..."
              required
              shadow
            />
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="lastName" className="font-bold text-[1rem] font-text">Last Name:</Label>
            </div>
            <TextInput
              onChange={getValue}
              value={formData.lastName}
              id="lastName"
              type="text"
              name="lastName"
              placeholder="Enter Last Name..."
              shadow
            />
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="contact" className="font-bold text-[1rem] font-text">Phone Number:</Label>
            </div>
            <TextInput
              onChange={getValue}
              value={formData.phone}
              id="contact"
              type="text"
              name="phone"
              placeholder="Enter Phone Number..."
              shadow
            />
          </div>

          <div>
            <div className="mb-2 block">
              <Label htmlFor="title" className="font-bold text-[1rem] font-text">Title:</Label>
            </div>
            <TextInput
              onChange={getValue}
              value={formData.title}
              id="title"
              type="text"
              name="title"
              placeholder="Enter a Title..."
              shadow
            />
          </div>

          <Button type="submit" className="font-bold text-[1rem] font-text cursor-pointer" >
            {formData._id ? "Update" : "Save"}
          </Button>
        </form>

        <div className="w-[75%] h-auto p-3 bg-[#83c5be] rounded-2xl max-md:w-[97%] mx-auto" > {/* ------Contact List----  */}
          <ContactList data={enquiryList} getAllEnquiries={getAllEnquiries} Swal={Swal} setFormData={setFormData}/> 
        </div>

      </div>
    </div>
  );
};

export default ContactInfo;
