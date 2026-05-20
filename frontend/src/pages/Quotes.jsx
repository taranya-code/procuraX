import { useEffect, useState } from "react"
import axios from "axios"

function Quotes() {

  const [vendors, setVendors] = useState([])

  useEffect(() => {
    fetchVendors()
  }, [])

  const fetchVendors = async () => {

    const res = await axios.get(
      "http://127.0.0.1:8000/vendors"
    )

    setVendors(res.data)
  }

  // AI SCORE CALCULATION
  const calculateScore = (vendor) => {

    const priceScore = 10000 - vendor.price

    const deliveryScore =
      100 - (vendor.delivery_days * 10)

    const ratingScore =
      vendor.rating * 20

    return (
      priceScore +
      deliveryScore +
      ratingScore
    )
  }

  // SORTED VENDORS
  const rankedVendors = [...vendors].sort(
    (a, b) =>
      calculateScore(b) -
      calculateScore(a)
  )

  const bestVendor = rankedVendors[0]

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold mb-10">
        AI Procurement Decision Engine
      </h1>

      {/* AI RECOMMENDATION */}

      {bestVendor && (

        <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white p-8 rounded-3xl shadow-2xl mb-10">

          <h2 className="text-3xl font-bold mb-3">
            AI Recommended Vendor
          </h2>

          <p className="text-2xl mb-2">
            {bestVendor.company_name}
          </p>

          <p>
            AI Score:
            {" "}
            {calculateScore(bestVendor)}
          </p>

          <div className="mt-4 text-gray-200">

            <p>
              ✔ Competitive pricing
            </p>

            <p>
              ✔ Good delivery timeline
            </p>

            <p>
              ✔ Strong vendor rating
            </p>

          </div>

        </div>

      )}

      {/* VENDOR CARDS */}

      <div className="grid grid-cols-3 gap-6">

        {rankedVendors.map((vendor, index) => (

          <div
            key={vendor.id}
            className={`p-6 rounded-2xl shadow bg-white ${
              index === 0
                ? "border-4 border-indigo-500"
                : ""
            }`}
          >

            {index === 0 && (

              <div className="bg-indigo-600 text-white inline-block px-4 py-1 rounded-full mb-4">
                AI Recommended
              </div>

            )}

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

            <p className="mt-4 font-bold text-indigo-600">
              AI Score:
              {" "}
              {calculateScore(vendor)}
            </p>

          </div>

        ))}

      </div>

    </div>
  )
}

export default Quotes