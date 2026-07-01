import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { ThemeContext } from '../context/ThemeContext'
import { useContext } from 'react'
import { FaSearch } from "react-icons/fa";


const Users = () => {

  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [search, setSearch] = useState('')

  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');


  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await axios.get("https://jsonplaceholder.typicode.com/users");
        setUsers(res.data);
        // console.log(res.data)
      }
      catch (err) {
        console.error(err)
        setError('Error fetching Users');
      }
      finally {
        setLoading(false);
      }

    }

    fetchUsers();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div
      className={`w-full h-full rounded flex flex-col 
    ${theme === "dark"
          ? "bg-blue-950   text-white"
          : "bg-gray-200 text-gray-600"
        }
  `}
    >
      <div
        className={`shadow rounded-lg rounded-b-none px-6 py-5 border relative
      ${theme === "dark"
            ? "bg-blue-950 border-blue-900 shadow-black/30"
            : "bg-white border-gray-300 shadow-gray-300"
          }
        
    `}
      >

        <h1 className="text-2xl font-semibold">
          All Users
        </h1>

        <p
          className={
            theme === "dark"
              ? "text-gray-300"
              : "text-gray-600"
          }
        >
          Manage and view all users of your product.
        </p>

        <div className='relative w-1/3 mt-5'>
          <FaSearch className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400' />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`w-full overflow-hidden h-full px-10 py-2 border-2 rounded outline-none transition-all
        ${theme === "dark"
                ? "bg-[#1B2A4D] border-blue-900 text-white placeholder:text-gray-400"
                : "bg-white border-gray-300 text-gray-800"
              }`}
            type="search"
            placeholder="Search users by name or email..."

          />

        </div>
        <button onClick={() => setShowModal(true)}
          className="px-5 py-2 rounded-lg bg-blue-500 text-white absolute right-7 bottom-6 cursor-pointer text-lg hover:bg-blue-700 transition-all">
          + Add User
        </button>

      </div>

      <div className="flex-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-gray-400 overflow-y-auto [&::-webkit-scrollbar-thumb]:rounded-[3px] cursor-pointer">

        <table
          className={`w-full table-auto
        ${theme === "dark"
              ? "bg-blue-950 text-white"
              : "bg-white text-gray-600"
            }
      `}
        >

          <thead
            className={`border-x sticky z-10 top-0
          ${theme === "dark"
                ? "bg-[#18284A] border-blue-900 text-gray-200"
                : "bg-gray-200 border-gray-300"
              }
        `}
          >
            <tr>
              <th className="px-6 py-3 text-left">ID</th>
              <th className="px-6 py-3 text-left">USER</th>
              <th className="px-6 py-3 text-left">EMAIL</th>
              <th className="px-6 py-3 text-left">JOINED</th>
              <th className="px-6 py-3 text-left">STATUS</th>
              <th className="px-6 py-3 text-left">ACTION</th>
            </tr>
          </thead>

          <tbody
            className={`shadow border
          ${theme === "dark"
                ? "bg-blue-950 border-blue-900"
                : "bg-white border-gray-300 shadow-gray-300"
              }
        `}
          >
            {filteredUsers.length === 0 ?

              <tr>
                <td colSpan="6" className="text-center py-5">
                  No users found
                </td>
              </tr>
              :

              filteredUsers.map((user) => (

                < tr
                  key={user.id}
                  onClick={() => navigate(`/user/${user.id}`)}
                  className={`border-b-2 transition-all
              ${theme === "dark"
                      ? "border-blue-900 hover:bg-[#23355f]"
                      : "border-b-gray-300 hover:bg-gray-200"
                    }
              `}

                >

                  <td
                    className={`px-6 py-3 font-medium
                ${theme === "dark"
                        ? "text-gray-300"
                        : "text-gray-500"
                      }
              `}
                  >
                    {user.id}
                  </td>

                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">

                      <img
                        src={`https://i.pravatar.cc/150?img=${user.id}`}
                        className="w-10 h-10 rounded-full"
                      />

                      <p className="font-medium">
                        {user.name}
                      </p>

                    </div>
                  </td>

                  <td
                    className={`text-sm px-6 py-3 font-medium
                ${theme === "dark"
                        ? "text-gray-300"
                        : "text-gray-600"
                      }
              `}
                  >
                    {user.email}
                  </td>

                  <td
                    className={`text-sm px-6 py-3 font-medium
                ${theme === "dark"
                        ? "text-gray-300"
                        : "text-gray-600"
                      }
              `}
                  >
                    Jan {10 + user.id}, 2024
                  </td>

                  <td
                    className={`text-sm px-6 py-3 font-medium text-[16px]
                ${theme === "dark"
                        ? "text-gray-300"
                        : "text-gray-600"
                      }
              `}
                  >

                    <p
                      className={
                        user.id % 2 === 0
                          ? "bg-green-100 text-green-600 py-2 rounded-xl text-center"
                          : "bg-red-100 text-red-600 text-center py-2 rounded-xl"
                      }
                    >
                      {user.id % 2 === 0
                        ? "Active"
                        : "Inactive"}
                    </p>

                  </td>

                  <td
                    className={`text-sm px-6 py-3 font-medium text-[18px] cursor-pointer
                ${theme === "dark"
                        ? "text-blue-400"
                        : "text-gray-600"
                      }
              `}
                  >
                    View
                  </td>
                </tr>

              ))
            }

          </tbody>

        </table>

      </div>

      {showModal && (
        <div
          onClick={() => {
            // setShowModal(false)
          }}
          className='fixed inset-0 bg-black/40 flex items-center justify-center z-999'>

          <div className='bg-gray-200 rounded-lg p-6 w-100 flex flex-col gap-5 h-fit'>

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className='px-10 py-2 rounded-lg  text-lg outline-none border-gray-600 border-2 text-black'
              type="text"
              placeholder='Enter Name'
            />

            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className='px-10 py-2 rounded-lg text-lg outline-none border-gray-600 border-2 text-black'
              type="text"
              placeholder='Enter Email'
            />

            <button
              onClick={() => {
                const newUser = {
                  id: users.length + 1,
                  name,
                  email,
                };
                setUsers([...users, newUser]);
                setShowModal(false);
                setName('')
                setEmail('')

              }
              }
              className='px-4 py-2 rounded-lg text-lg border-none bg-gray-700 text-white cursor-pointer active:scale-97'>
              Submit
            </button>

          </div>
        </div>
      )}

    </div >
  )
}
export default Users
