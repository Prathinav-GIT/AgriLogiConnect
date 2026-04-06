import { useState, useEffect } from 'react'
import { collection, onSnapshot, addDoc, deleteDoc, updateDoc, doc } from 'firebase/firestore'
import { db } from '../config/firebase'

export function useShipments() {
  const [shipments, setShipments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'shipments'), (snapshot) => {
      const data = snapshot.docs.map(d => ({ id: d.id, ...d.data() }))
      setShipments(data)
      setLoading(false)
    })
    return unsubscribe
  }, [])

  const addShipment = (data) => addDoc(collection(db, 'shipments'), data)
  const removeShipment = (id) => deleteDoc(doc(db, 'shipments', id))
  const updateShipment = (id, data) => updateDoc(doc(db, 'shipments', id), data)

  return { shipments, loading, addShipment, removeShipment, updateShipment }
}
