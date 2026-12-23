import { useState } from 'react'
import { propertyListings } from '../data/propertyListings.js'
import AdminQueueContext from './adminQueueContext.js'

const initialQueue = [
  {
    id: 'PK-49219',
    city: 'Lahore',
    title: '1 Kanal House, DHA Phase 6',
    details: 'Lahore · 5 Bed · Photos attached',
    seller: 'Hamza Tariq',
    email: 'hamza.tariq@gmail.com',
    phone: '+92 300 8421904',
    demand: 'PKR 7.25 Cr',
    photoCount: 12,
    mapPin: 'Block K',
    averagePrice: 'PKR 7.15 Cr',
    image: propertyListings[0].image,
    interiorImage: propertyListings[4].image,
  },
  {
    id: 'PK-48198',
    city: 'Islamabad',
    title: '10 Marla Plot, DHA Phase 2',
    details: 'Islamabad · Sector J · Resubmitted',
    seller: 'Bilal Ahmed',
    email: 'bilal.ahmed@gmail.com',
    phone: '+92 333 5120981',
    demand: 'PKR 4.65 Cr',
    photoCount: 12,
    mapPin: 'Sector J',
    averagePrice: 'PKR 4.60 Cr',
    image: propertyListings[4].image,
    interiorImage: propertyListings[0].image,
  },
  {
    id: 'PK-49144',
    city: 'Karachi',
    title: '3 Bed Apartment, Clifton Block 2',
    details: 'Karachi · 2,450 Sq Ft · Sea View',
    seller: 'Sanaullah Khan',
    email: 'sanaullah.k@gmail.com',
    phone: '+92 321 2049182',
    demand: 'PKR 4.20 Cr',
    photoCount: 9,
    mapPin: 'Clifton Block 2',
    averagePrice: 'PKR 4.10 Cr',
    image: propertyListings[2].image,
    interiorImage: propertyListings[1].image,
  },
  {
    id: 'PK-49004',
    city: 'Rawalpindi',
    title: '10 Marla House, Bahria Town',
    details: 'Rawalpindi · Phase 7 · Double unit',
    seller: 'Usman Farooq',
    email: 'usman.farooq@gmail.com',
    phone: '+92 300 8421904',
    demand: 'PKR 3.60 Cr',
    photoCount: 10,
    mapPin: 'Phase 7',
    averagePrice: 'PKR 3.55 Cr',
    image: propertyListings[3].image,
    interiorImage: propertyListings[1].image,
  },
].map((property) => ({ ...property, status: 'pending' }))

export default function AdminQueueProvider({ children }) {
  const [queue, setQueue] = useState(initialQueue)
  const pendingCount = queue.filter((property) => property.status === 'pending').length

  const updateProperty = (id, status) => {
    setQueue((currentQueue) => currentQueue.map((property) => (
      property.id === id && property.status === 'pending'
        ? { ...property, status }
        : property
    )))
  }

  return (
    <AdminQueueContext.Provider value={{ queue, pendingCount, updateProperty }}>
      {children}
    </AdminQueueContext.Provider>
  )
}
