import React, { useState, useEffect } from "react";
import { Button, Checkbox, Label, Textarea, TextInput } from "flowbite-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

export default function Enquiry() {
  let [allUsers, setAllUsers] = useState([]);
  let [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    _id: "",
  });

  let callingForm = (e) => {
    e.preventDefault();
    // alert("j");

    // let formData = {
    //   name: e.target.name.value,
    //   email: e.target.email.value,
    //   phone: e.target.phone.value,
    //   message: e.target.msg.value,
    // };

    if (formData._id) {
      // UPDATE
      axios.put(
          `http://localhost:8023/api/user/data/update/${formData._id}`,
          formData,
        )
        .then((res) => {
          console.log(res.data);

          toast.success("Enquiry Updated sccessfully");
          getAllUsers();
          setFormData({
            name: "",
            email: "",
            phone: "",
            message: "",
            _id: "",
          });
        });

    } else {
      axios
        .post("http://localhost:8023/api/user/data/insert", formData)
        .then((res) => {
          console.log(res.data);
          toast.success("Enquiry saved sccessfully");
          getAllUsers();
    
          setFormData({
            name: "",
            email: "",
            phone: "",
            message: "",
          });
        });

    }
  };

  let getValue = (e) => {
    let oldData = { ...formData };
    let inputName = e.target.id;
    let inputValue = e.target.value;
    oldData[inputName] = inputValue;
    setFormData(oldData);
    console.log(oldData);
  };

  let getAllUsers = () => {
    axios
      .get("http://localhost:8023/api/user/data/view")
      .then((res) => {
        return res.data;
      })
      .then((finalData) => {
        if (finalData.status) {
          setAllUsers(finalData.allUsers);
          // console.log(finalData.allUsers);
        }
      });
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  return (
    <div className="bg-blue-200 h-screen ">
      <ToastContainer />
      <h1 className="text-center font-bold text-4xl py-[4rem]">
        USER ENQUIRY FORM
      </h1>

      <div className=" max-w-330 mx-auto bg-blue-100 flex lg:flex-row flex-col justify-center items-center lg:items-start w-full p-[1.5rem] pt-[3rem] gap-5 rounded-4xl">
        {/* FORM */}
        <div className="form lg:w-[30%]  w-full bg-blue-200 rounded-2xl  ">
          <form
            className="flex w-full flex-col gap-4  p-[35px_20px]"
            onSubmit={callingForm}
          >
            <div>
              <div className="mb-2 block">
                <Label htmlFor="name">Your Name</Label>
              </div>
              <TextInput
                id="name"
                type="text"
                onChange={getValue}
                value={formData.name}
                name="name"
                placeholder="Enter your name"
                required
              />
            </div>

            <div>
              <div className="mb-2 block">
                <Label htmlFor="email">Your Email</Label>
              </div>
              <TextInput
                id="email"
                name="email"
                type="email"
                onChange={getValue}
                value={formData.email}
                placeholder="Enter your name"
                required
              />
            </div>

            <div>
              <div className="mb-2 block">
                <Label htmlFor="phone">Your Phone</Label>
              </div>
              <TextInput
                id="phone"
                type="text"
                name="phone"
                onChange={getValue}
                value={formData.phone}
                placeholder="Enter your phone"
                required
              />
            </div>

            <div>
              <div className="mb-2 block">
                <Label htmlFor="message">Your Message</Label>
              </div>
              <Textarea
                id="message"
                type="text"
                name="message"
                onChange={getValue}
                value={formData.message}
                placeholder="Enter your message"
                row={1}
                required
              />
            </div>

            <div className="flex items-center gap-2">
              <Checkbox id="remember" />
              <Label htmlFor="remember">Remember me</Label>
            </div>
            <Button type="submit" className="bg-blue-500">
              {formData._id ? "Update" : "Save"}
            </Button>
          </form>
        </div>

        {/* TABLE */}
        <UserData
          data={allUsers}
          getAllUsers={getAllUsers}
          setFormData={setFormData}
        />
      </div>
    </div>
  );
}

// TABLE
function UserData({ data, getAllUsers, setFormData }) {
  // DELETE ROW
  let deleteRow = (id) => {
    axios
      .delete(`http://localhost:8023/api/user/data/delete/${id}`)
      .then((res) => {
        console.log(res);
        toast.error("Enquiry Deleted Successfully");
        getAllUsers();
      });
    alert(id);
  };

  // UPDATE ROW
  let editData = (editId) => {
    axios
      .get(`http://localhost:8023/api/user/data/single/${editId}`)
      .then((res) => {
        let data = res.data.enquiry;
        setFormData(data);
        console.log(data);
      });
    // alert(editId)
  };

  return (
    <div className="table lg:w-[70%] w-full bg-blue-200 mt-[3rem] lg:m-0 p-[1rem_0.5rem] rounded-2xl ">
      <h1 className="text-center font-bold text-2xl py-[1rem]">USER DATA</h1>

      <Table>
        <TableHead>
          <TableRow>
            <TableHeadCell>S:No</TableHeadCell>
            <TableHeadCell>Name</TableHeadCell>
            <TableHeadCell>Email</TableHeadCell>
            <TableHeadCell>Phone</TableHeadCell>
            <TableHeadCell>Message</TableHeadCell>
            <TableHeadCell>Delete</TableHeadCell>
            <TableHeadCell>Edit</TableHeadCell>
          </TableRow>
        </TableHead>

        <TableBody className="divide-y">
          {data.length >= 1 ? (
            data.map((item, i) => {
              return (
                <>
                  <TableRow
                    key={i}
                    className="bg-white dark:border-gray-700 dark:bg-gray-800"
                  >
                    <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                      {i + 1}
                    </TableCell>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.email}</TableCell>
                    <TableCell>{item.phone}</TableCell>
                    <TableCell>{item.message}</TableCell>
                    <TableCell>
                      <a
                        href="#"
                        className="font-medium text-red-600 hover:underline "
                        onClick={() => deleteRow(item._id)}
                      >
                        Delete
                      </a>
                    </TableCell>
                    <TableCell>
                      <a
                        href="#"
                        className="font-medium text-cyan-600 hover:underline"
                        onClick={() => editData(item._id)}
                      >
                        Edit
                      </a>
                    </TableCell>
                  </TableRow>
                </>
              );
            })
          ) : (
            <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
              <TableCell
                colSpan={7}
                className="whitespace-nowrap font-medium text-gray-900 "
              >
                No Data Found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
