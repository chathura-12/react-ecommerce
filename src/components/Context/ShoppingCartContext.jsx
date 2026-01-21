import { createContext, useContext, useState } from "react";
import { products } from "../data"

const ShoppingCartContext = createContext({})

export function useShoppingCart() {
    return useContext(ShoppingCartContext)
}

export default function ShoppingCartProvider({ children }) {
    const [cartItems, setCartItems] = useState([])
    const [success, setSuccess] = useState(false)
    const [loggedin, setLoggedin] = useState(false)
    const [name, setName] = useState('')
    const [hasAccount, setHasAccount] = useState(false)
    const [values, setValues] = useState({
        firstName: '',
        lastName: '',
        email: '',
        address: '',
        city: '',
        state: '',
        cardNumber: '',
        expiryDate: '',
        CVV: ''
    })

    const cartQunatity = cartItems.reduce(
        (quantity, item) => item.quantity + quantity, 0)


    function getItemQunatity(id) {
        return cartItems.find(item => item.id === id)?.quantity || 0
    }

    function increaseQuantity(id) {
        setCartItems(currentItems => {
            if (currentItems.find(item => item.id === id) == null) {
                return [...currentItems, { id, quantity: 1 }]
            } else {
                return currentItems.map(item => {
                    if (item.id === id) {
                        return { ...item, quantity: item.quantity + 1 }
                    }
                    else {
                        return item
                    }
                })
            }
        }
        )
    }

    function decreaseQuantity(id) {
        setCartItems(currentItems => {
            if (currentItems.find(item => item.id === id)?.quantity === 1) {
                return currentItems.filter(item => item.id !== id)
            } else {
                return currentItems.map(item => {
                    if (item.id === id) {
                        return { ...item, quantity: item.quantity - 1 }
                    }
                    else {
                        return item
                    }
                })
            }
        }
        )
    }

    function removeCartItems(id) {
        setCartItems(currentItems => {
            return currentItems.filter(item => item.id !== id)
        })
    }

    function handleOrder() {
        setCartItems([])
        setSuccess(true)
    }

    function handleSubmit(e) {
            e.preventDefault()
            setName(values.firstName)
            setLoggedin(true)
            setHasAccount(true)
            setValues({
                firstName: '',
                lastName: '',
                email: '',
                address: '',
                city: '',
                state: '',
                cardNumber: '',
                expiryDate: '',
                CVV: ''
            })
    }

    return (
        <ShoppingCartContext.Provider value={{ 
            getItemQunatity,
            increaseQuantity,
            decreaseQuantity,
            removeCartItems,
            cartItems,
            cartQunatity,
            values,
            setValues,
            handleSubmit,
            name,
            loggedin,
            setLoggedin,
            hasAccount,
            handleOrder,
            success,
            setSuccess
        }}>
            {children}
        </ShoppingCartContext.Provider>
    )
}