import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [vendors, setVendors] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/vendors")
      .then((res) => {
        setVendors(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-8">
        Vendor Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-6">
        {vendors.map((vendor) => (
          <div
            key={vendor.id}
            className="bg-white shadow-lg rounded-xl p-6"
          >
            <h2 className="text-2xl font-bold">
              {vendor.company_name}
            </h2>

            <p>Price: ₹{vendor.price}</p>
            <p>Rating: {vendor.rating}/10</p>
            <p>Delivery: {vendor.delivery_days} days</p>
          </div>
        ))}
      </div>
    </div>
  );
}