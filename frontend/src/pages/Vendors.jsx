import { useEffect, useState } from "react"
import axios from "axios"

function Vendors() {

  const [vendors, setVendors] = useState([])

  const [formData, setFormData] = useState({
    company_name: "",
    price: "",
    delivery_days: "",
    rating: ""
  })

  useEffect(() => {
    fetchVendors()
  }, [])

  const fetchVendors = async () => {

    const res = await axios.get(
      "http://127.0.0.1:8000/vendors"
    )

    setVendors(res.data)
  }

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const addVendor = async () => {

    await axios.post(
      "http://127.0.0.1:8000/vendors",
      formData
    )

    fetchVendors()

    setFormData({
      company_name: "",
      price: "",
      delivery_days: "",
      rating: ""
    })
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold mb-8">
        Vendor Management
      </h1>

      {/* FORM */}

      <div className="bg-white p-6 rounded-2xl shadow mb-10">

        <h2 className="text-2xl font-semibold mb-6">
          Add Vendor
        </h2>

        <div className="grid grid-cols-2 gap-4">

          <input
            type="text"
            name="company_name"
            placeholder="Company Name"
            value={formData.company_name}
            onChange={handleChange}
            className="p-4 border rounded-xl"
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="p-4 border rounded-xl"
          />

          <input
            type="number"
            name="delivery_days"
            placeholder="Delivery Days"
            value={formData.delivery_days}
            onChange={handleChange}
            className="p-4 border rounded-xl"
          />

          <input
            type="number"
            name="rating"
            placeholder="Rating"
            value={formData.rating}
            onChange={handleChange}
            className="p-4 border rounded-xl"
          />

        </div>

        <button
          onClick={addVendor}
          className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl"
        >
          Add Vendor
        </button>

      </div>

      {/* VENDORS */}

      <div className="grid grid-cols-3 gap-6">

        {vendors.map((vendor) => (

          <div
            key={vendor.id}
            className="bg-white p-6 rounded-2xl shadow"
          >

            <h2 className="text-2xl font-semibold">
              {vendor.company_name}
            </h2>

            <p className="mt-3">
              Price: ₹{vendor.price}
            </p>

            <p>
              Delivery: {vendor.delivery_days} days
            </p>

            <p>
              Rating: {vendor.rating}/10
            </p>

          </div>

        ))}

      </div>

    </div>
  )
}

export default Vendors