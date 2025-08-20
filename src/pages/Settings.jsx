import React from 'react'

const Settings = () => {
    return (
        <div>
            setting
        </div>
    )
}

export default Settings









// import React, { useState } from "react";
// import { useForm } from "react-hook-form";
// import { Plus, X, Star, Package, DollarSign, Percent } from "lucide-react";

// const Dashboard = () => {
//   const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  
//   // Sample product data (since we don't have the actual API data)
//   const products = [
//     {
//       id: 1,
//       title: "iPhone 14 Pro",
//       brand: "Apple",
//       category: "Smartphones",
//       price: 999,
//       discountPercentage: 5,
//       rating: 4.8,
//       stock: 25,
//       availabilityStatus: "In Stock",
//       thumbnail: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=150&h=150&fit=crop"
//     },
//     {
//       id: 2,
//       title: "Samsung Galaxy S23",
//       brand: "Samsung",
//       category: "Smartphones",
//       price: 799,
//       discountPercentage: 10,
//       rating: 4.6,
//       stock: 0,
//       availabilityStatus: "Out of Stock",
//       thumbnail: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=150&h=150&fit=crop"
//     },
//     {
//       id: 3,
//       title: "MacBook Air M2",
//       brand: "Apple",
//       category: "Laptops",
//       price: 1199,
//       discountPercentage: 8,
//       rating: 4.9,
//       stock: 15,
//       availabilityStatus: "In Stock",
//       thumbnail: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=150&h=150&fit=crop"
//     },
//     {
//       id: 4,
//       title: "Sony WH-1000XM4",
//       brand: "Sony",
//       category: "Headphones",
//       price: 349,
//       discountPercentage: 15,
//       rating: 4.7,
//       stock: 32,
//       availabilityStatus: "In Stock",
//       thumbnail: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150&h=150&fit=crop"
//     },
//     {
//       id: 5,
//       title: "Dell XPS 13",
//       brand: "Dell",
//       category: "Laptops",
//       price: 899,
//       discountPercentage: 12,
//       rating: 4.5,
//       stock: 8,
//       availabilityStatus: "In Stock",
//       thumbnail: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=150&h=150&fit=crop"
//     },
//     {
//       id: 6,
//       title: "iPad Pro 11",
//       brand: "Apple",
//       category: "Tablets",
//       price: 799,
//       discountPercentage: 6,
//       rating: 4.8,
//       stock: 0,
//       availabilityStatus: "Out of Stock",
//       thumbnail: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=150&h=150&fit=crop"
//     }
//   ];

//   const handleAddUser = () => {
//     setIsAddUserModalOpen(true);
//   };

//   const handleCloseModal = () => {
//     setIsAddUserModalOpen(false);
//   };

//   const handleUserSubmit = async (userData) => {
//     try {
//       console.log('New user data:', userData);
//       alert(`User added successfully!\nName: ${userData.name}\nEmail: ${userData.email}\nPhone: ${userData.phone}`);
//       setIsAddUserModalOpen(false);
//     } catch (error) {
//       console.error('Error adding user:', error);
//     }
//   };

//   // React Hook Form setup
//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//     reset
//   } = useForm({
//     defaultValues: {
//       name: '',
//       email: '',
//       phone: '',
//       role: 'User',
//       status: 'Active'
//     }
//   });

//   const onFormSubmit = async (data) => {
//     await handleUserSubmit(data);
//     reset();
//   };

//   return (
//     <div className="bg-gray-100 min-h-screen p-6">
//       {/* Header */}
//       <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">Product Management</h1>
//             <p className="text-gray-600 mt-1">Manage your products in a beautiful grid layout</p>
//           </div>
//           <button
//             onClick={handleAddUser}
//             className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-semibold w-full sm:w-auto"
//           >
//             <Plus className="w-4 h-4" />
//             Add User
//           </button>
//         </div>
//       </div>

//       {/* Products Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//         {products.map((product) => (
//           <div key={product.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
//             {/* Product Image */}
//             <div className="relative">
//               <img 
//                 src={product.thumbnail} 
//                 alt={product.title}
//                 className="w-full h-48 object-cover"
//               />
//               <div className="absolute top-3 right-3">
//                 <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                   product.availabilityStatus === "In Stock" 
//                     ? "bg-green-100 text-green-800" 
//                     : "bg-red-100 text-red-800"
//                 }`}>
//                   {product.availabilityStatus}
//                 </span>
//               </div>
//               {product.discountPercentage > 0 && (
//                 <div className="absolute top-3 left-3">
//                   <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
//                     -{product.discountPercentage}%
//                   </span>
//                 </div>
//               )}
//             </div>

//             {/* Product Details */}
//             <div className="p-4">
//               <div className="mb-3">
//                 <h3 className="font-semibold text-gray-900 text-lg mb-1 truncate">
//                   {product.title}
//                 </h3>
//                 <p className="text-sm text-gray-600">{product.brand} • {product.category}</p>
//               </div>

//               {/* Price and Rating */}
//               <div className="flex items-center justify-between mb-3">
//                 <div className="flex items-center gap-1">
//                   <DollarSign className="w-4 h-4 text-green-600" />
//                   <span className="text-xl font-bold text-gray-900">{product.price}</span>
//                 </div>
//                 <div className="flex items-center gap-1">
//                   <Star className="w-4 h-4 text-yellow-500 fill-current" />
//                   <span className="text-sm font-medium text-gray-700">{product.rating}</span>
//                 </div>
//               </div>

//               {/* Stock and Discount */}
//               <div className="flex items-center justify-between text-sm">
//                 <div className="flex items-center gap-1">
//                   <Package className="w-4 h-4 text-gray-500" />
//                   <span className={`font-medium ${
//                     product.stock > 0 ? 'text-gray-700' : 'text-red-600'
//                   }`}>
//                     {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
//                   </span>
//                 </div>
//                 {product.discountPercentage > 0 && (
//                   <div className="flex items-center gap-1">
//                     <Percent className="w-4 h-4 text-blue-500" />
//                     <span className="text-blue-600 font-medium">{product.discountPercentage}% off</span>
//                   </div>
//                 )}
//               </div>

//               {/* Action Buttons */}
//               <div className="mt-4 flex gap-2">
//                 <button className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium">
//                   Edit
//                 </button>
//                 <button className="flex-1 bg-gray-100 text-gray-700 py-2 px-3 rounded-md hover:bg-gray-200 transition-colors text-sm font-medium">
//                   View
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Add User Modal */}
//       {isAddUserModalOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//           <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
//             <div className="flex items-center justify-between p-6 border-b">
//               <h2 className="text-xl font-semibold text-gray-900">Add New User</h2>
//               <button
//                 onClick={handleCloseModal}
//                 className="text-gray-400 hover:text-gray-600 transition-colors"
//               >
//                 <X className="w-6 h-6" />
//               </button>
//             </div>

//             <div className="p-6 space-y-6">
//               {/* Name Field */}
//               <div>
//                 <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
//                   Full Name *
//                 </label>
//                 <input
//                   type="text"
//                   id="name"
//                   {...register("name", {
//                     required: "Name is required",
//                     minLength: {
//                       value: 2,
//                       message: "Name must be at least 2 characters"
//                     }
//                   })}
//                   className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors ${
//                     errors.name ? 'border-red-500' : 'border-gray-300'
//                   }`}
//                   placeholder="Enter full name"
//                 />
//                 {errors.name && (
//                   <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
//                 )}
//               </div>

//               {/* Email Field */}
//               <div>
//                 <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
//                   Email Address *
//                 </label>
//                 <input
//                   type="email"
//                   id="email"
//                   {...register("email", {
//                     required: "Email is required",
//                     pattern: {
//                       value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
//                       message: "Invalid email address"
//                     }
//                   })}
//                   className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors ${
//                     errors.email ? 'border-red-500' : 'border-gray-300'
//                   }`}
//                   placeholder="Enter email address"
//                 />
//                 {errors.email && (
//                   <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
//                 )}
//               </div>

//               {/* Phone Field */}
//               <div>
//                 <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
//                   Phone Number *
//                 </label>
//                 <input
//                   type="tel"
//                   id="phone"
//                   {...register("phone", {
//                     required: "Phone number is required",
//                     pattern: {
//                       value: /^[+]?[\d\s\-\(\)]{10,}$/,
//                       message: "Invalid phone number"
//                     }
//                   })}
//                   className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors ${
//                     errors.phone ? 'border-red-500' : 'border-gray-300'
//                   }`}
//                   placeholder="Enter phone number"
//                 />
//                 {errors.phone && (
//                   <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
//                 )}
//               </div>

//               {/* Role Field */}
//               <div>
//                 <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2">
//                   Role
//                 </label>
//                 <select
//                   id="role"
//                   {...register("role")}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
//                 >
//                   <option value="User">User</option>
//                   <option value="Admin">Admin</option>
//                   <option value="Editor">Editor</option>
//                   <option value="Manager">Manager</option>
//                 </select>
//               </div>

//               {/* Status Field */}
//               <div>
//                 <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
//                   Status
//                 </label>
//                 <select
//                   id="status"
//                   {...register("status")}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
//                 >
//                   <option value="Active">Active</option>
//                   <option value="Inactive">Inactive</option>
//                   <option value="Pending">Pending</option>
//                 </select>
//               </div>

//               {/* Form Actions */}
//               <div className="flex justify-end space-x-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={handleCloseModal}
//                   className="px-4 py-2 text-gray-700 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
//                   disabled={isSubmitting}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => handleSubmit(onFormSubmit)()}
//                   disabled={isSubmitting}
//                   className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//                 >
//                   {isSubmitting ? 'Adding User...' : 'Add User'}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Dashboard;

