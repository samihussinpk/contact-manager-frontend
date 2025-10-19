// import React from 'react'
// import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow, Button } from "flowbite-react";
// import axios from 'axios';
// import { WhatsappShareButton, WhatsappIcon } from "react-share"; // <-- Added from react-share

// const ContactList = ({ data, getAllEnquiries, Swal, setFormData }) => {
//   //.......start........to delete data.......(DELETE)........
//   let deleteRow = (deleteId) => {
//     Swal.fire({
//       title: "Do you want to Delete?",
//       showDenyButton: true,
//       showCancelButton: true,
//       confirmButtonText: "Yes",
//       denyButtonText: `No`
//     }).then((result) => {
//       if (result.isConfirmed) {
//         axios.delete(`http://localhost:8020/api/website/contact/delete/${deleteId}`)
//           .then((res) => {
//             Swal.fire("Deleted!", "", "success");
//             getAllEnquiries();
//           });
//       }
//     });
//   };
//   //........end.......to delete data.......(DELETE)........

//   //......start.........to update...........(PUT)........ 
//   let updateEntry = (updateId) => {
//     axios.get(`http://localhost:8020/api/website/contact/singleRow/${updateId}`)
//       .then((res) => {
//         let data = res.data;
//         setFormData(data.enquiry);
//       });
//   };
//   //......end.........to update...........(PUT)........ 

//   return (
//     <div className="overflow-x-auto font-bold text-[1rem] font-text">
//       <h1 className='text-[1.3rem] font-bold text-center pb-2 font-sub-headings'>Contact List</h1>
//       <Table className='font-bold text-[1rem] font-text'>
//         <TableHead>
//           <TableRow className='font-bold text-[0.9rem] font-text'>
//             <TableHeadCell>S.NO.</TableHeadCell>
//             <TableHeadCell>First Name</TableHeadCell>
//             <TableHeadCell>Last Name</TableHeadCell>
//             <TableHeadCell>Phone Number</TableHeadCell>
//             <TableHeadCell>Title</TableHeadCell>
//             <TableHeadCell>Delete</TableHeadCell>
//             <TableHeadCell>Edit</TableHeadCell>
//             <TableHeadCell>Share</TableHeadCell>
//           </TableRow>
//         </TableHead>
//         <TableBody className="divide-y">
//           {
//             data.length >= 1 ? (
//               data.map((item, index) => {
//                 // Create the message for WhatsApp
//                 const message = `📇 Contact Details:\n👤 Name: ${item.firstName} ${item.lastName}\n📞 Phone: ${item.phone}\n💼 Title: ${item.title}`;

//                 return (
//                   <TableRow key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800">
//                     <TableCell>{index + 1}</TableCell>
//                     <TableCell>{item.firstName}</TableCell>
//                     <TableCell>{item.lastName}</TableCell>
//                     <TableCell>{item.phone}</TableCell>
//                     <TableCell>{item.title}</TableCell>
//                     <TableCell>
//                       <Button
//                         onClick={() => deleteRow(item._id)}
//                         color="red"
//                         className='bg-red-600 cursor-pointer hover:bg-red-800'
//                       >
//                         Delete
//                       </Button>
//                     </TableCell>
//                     <TableCell>
//                       <Button
//                         onClick={() => updateEntry(item._id)}
//                         color="blue"
//                         className='bg-blue-600 cursor-pointer hover:bg-blue-800'
//                       >
//                         Edit
//                       </Button>
//                     </TableCell>
//                     <TableCell>
//                       <WhatsappShareButton
//                         url={" "} // required, can be your website or left generic
//                         title={message}
//                         // separator="\n\n"
//                       >
//                         <WhatsappIcon size={40} round />
//                       </WhatsappShareButton>
//                     </TableCell>
//                   </TableRow>
//                 );
//               })
//             ) : (
//               <TableRow className="bg-red-400 dark:border-gray-700 dark:bg-gray-800 absolute pl-[41.19%] pr-[41.2%] ">
//                 <TableCell className="font-bold text-black font-textfont">
//                   No Data Found!
//                 </TableCell>
//               </TableRow>
//             )
//           }
//         </TableBody>
//       </Table>
//     </div>
//   );
// };

// export default ContactList;
// ...........................................................................

import React, { useState, useEffect } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow, Button } from "flowbite-react";
import axios from 'axios';
import { WhatsappShareButton, WhatsappIcon } from "react-share";

const ContactList = ({ data, getAllEnquiries, Swal, setFormData }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState(data);

  // Update filtered data when user types or data changes
  useEffect(() => {
    const filtered = data.filter((item) =>
      [item.firstName, item.lastName, item.phone, item.title]
        .some((field) =>
          field?.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
    );
    setFilteredData(filtered);
  }, [searchTerm, data]);

  //.......start........to delete data.......(DELETE)........
  let deleteRow = (deleteId) => {
    Swal.fire({
      title: "Do you want to Delete?",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Yes",
      denyButtonText: `No`
    }).then((result) => {
      if (result.isConfirmed) {
        axios.delete(`http://localhost:8020/api/website/contact/delete/${deleteId}`)
          .then(() => {
            Swal.fire("Deleted!", "", "success");
            getAllEnquiries();
          });
      }
    });
  };
  //........end.......to delete data.......(DELETE)........

  //......start.........to update...........(PUT)........ 
  let updateEntry = (updateId) => {
    axios.get(`http://localhost:8020/api/website/contact/singleRow/${updateId}`)
      .then((res) => {
        let data = res.data;
        setFormData(data.enquiry);
      });
  };
  //......end.........to update...........(PUT)........ 

  return (
    <div className="overflow-x-auto font-bold text-[1rem] font-text p-4">
      <h1 className='text-[1.3rem] font-bold text-center pb-2 font-sub-headings'>
        Contact List
      </h1>

      {/* 🔍 Search Bar */}
      <input
        type="text"
        placeholder="Search by First Name, Last Name, Phone or Title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="mb-4 w-full p-2 border border-gray-300 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
      />

      <Table className='font-bold text-[1rem] font-text'>
        <TableHead>
          <TableRow className='font-bold text-[0.9rem] font-text'>
            <TableHeadCell>S.NO.</TableHeadCell>
            <TableHeadCell>First Name</TableHeadCell>
            <TableHeadCell>Last Name</TableHeadCell>
            <TableHeadCell>Phone Number</TableHeadCell>
            <TableHeadCell>Title</TableHeadCell>
            <TableHeadCell>Delete</TableHeadCell>
            <TableHeadCell>Edit</TableHeadCell>
            <TableHeadCell>Share</TableHeadCell>
          </TableRow>
        </TableHead>

        <TableBody className="divide-y">
          {
            filteredData.length >= 1 ? (
              filteredData.map((item, index) => {
                const message = `📇 Contact Details:\n👤 Name: ${item.firstName} ${item.lastName}\n📞 Phone: ${item.phone}\n💼 Title: ${item.title}`;

                return (
                  <TableRow key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{item.firstName}</TableCell>
                    <TableCell>{item.lastName}</TableCell>
                    <TableCell>{item.phone}</TableCell>
                    <TableCell>{item.title}</TableCell>
                    <TableCell>
                      <Button
                        onClick={() => deleteRow(item._id)}
                        color="red"
                        className='bg-red-600 cursor-pointer hover:bg-red-800'
                      >
                        Delete
                      </Button>
                    </TableCell>
                    <TableCell>
                      <Button
                        onClick={() => updateEntry(item._id)}
                        color="blue"
                        className='bg-blue-600 cursor-pointer hover:bg-blue-800'
                      >
                        Edit
                      </Button>
                    </TableCell>
                    <TableCell>
                      <WhatsappShareButton
                        url={" "}
                        title={message}
                      >
                        <WhatsappIcon size={40} round />
                      </WhatsappShareButton>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow className="bg-red-400 dark:border-gray-700 dark:bg-gray-800">
                <TableCell className="font-bold text-black text-center" colSpan="8">
                  No Data Found!
                </TableCell>
              </TableRow>
            )
          }
        </TableBody>
      </Table>
    </div>
  );
};

export default ContactList;

