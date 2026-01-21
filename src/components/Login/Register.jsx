import { useEffect, useState } from "react"
import successLogo from '../../assets/RegCheck.png'
import { replace, useNavigate } from "react-router-dom"
import { useShoppingCart } from "../Context/ShoppingCartContext"

export default function Register() {
    const navigate = useNavigate()

    const {values, setValues, loggedin, setLoggedin, handleSubmit} = useShoppingCart()

    function handleChange(e) {
        setValues({ ...values, [e.target.name]: [e.target.value] })
    }

    useEffect(() => {
        if (loggedin) {
            const timer = setTimeout(() => {
                navigate(-1)
                setLoggedin(false)
            }, 3000)
            return () => clearTimeout(timer)
        }
    },[loggedin, navigate])

    return (
        <section className="w-full min-h-100 flex justify-center items-center">
            {
                !loggedin ?
                    <form
                        onSubmit={handleSubmit}
                        className="w-120 p-2 flex items-center justify-center">
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
                            <legend id='Login' className="fieldset-legend text-2xl">Register</legend>
                            <h1 className="text-lg font-semibold mb-4">Shipping Information</h1>
                            <div className="flex gap-2">
                                <div>
                                    <label className="label">First Name</label>
                                    <input
                                        value={values.firstName}
                                        onChange={(e) => handleChange(e)}
                                        required
                                        name='firstName' type="text" className="input validator w-full" autoComplete="off" placeholder="First Name" />
                                </div>
                                <div>
                                    <label className="label">Last Name</label>
                                    <input
                                        value={values.lastName}
                                        onChange={(e) => handleChange(e)}
                                        required
                                        name='lastName' type="text" className="input validator w-full" autoComplete="off" placeholder="Last Name" />
                                </div>
                            </div>
                            <label className="label">Email</label>
                            <input
                                onChange={(e) => handleChange(e)}
                                required
                                value={values.email}
                                name='email' type="email" className="input validator w-full" placeholder="Email" />
                            <label className="label">Address</label>
                            <input
                                onChange={(e) => handleChange(e)}
                                required
                                value={values.address}
                                name='address' type="text" className="input validator w-full" autoComplete="off" placeholder="Address" />

                            <div className="flex gap-2">
                                <div>
                                    <label className="label">City</label>
                                    <input
                                        value={values.city}
                                        onChange={(e) => handleChange(e)}
                                        required
                                        name='city' type="text" className="input validator w-full" placeholder="City" />
                                </div>

                                <div>
                                    <label className="label">State</label>
                                    <input
                                        value={values.state}
                                        onChange={(e) => handleChange(e)}
                                        required
                                        name='state' type="text" className="input validator w-full" placeholder="State" />
                                </div>

                            </div>

                            <h1 className="text-lg font-semibold mt-4 my-2">Payment Information</h1>

                            <label className="label">Card Number</label>
                            <input
                                value={values.cardNumber}
                                required
                                onChange={(e) => handleChange(e)}
                                name='cardNumber' type="text"
                                className="input validator tabular-nums w-full"
                                pattern="[0-9]*"
                                minLength="16"
                                maxLength="16"
                                placeholder="0123 4567 9876 5432" />

                            <div className="flex gap-2">
                                <div>
                                    <label className="label">Expiry Date</label>
                                    <input
                                        value={values.expiryDate}
                                        required
                                        onChange={(e) => handleChange(e)}
                                        name="expiryDate"
                                        type="text"
                                        className="input validator w-full"
                                        pattern="[0-9]*"
                                        minLength="4"
                                        maxLength="4"
                                        placeholder="MM/YY" />
                                </div>

                                <div>
                                    <label className="label">CVV</label>
                                    <input
                                        value={values.CVV}
                                        required
                                        onChange={(e) => handleChange(e)}
                                        name='CVV'
                                        type="text"
                                        className="input validator w-full"
                                        pattern="[0-9]*"
                                        minLength="3"
                                        maxLength="3"
                                        placeholder="123" />
                                </div>

                            </div>
                            <button className="btn bg-sky-800 text-white mt-4">Login</button>
                        </fieldset>
                    </form> :
                    <div className="fixed inset-0 h-full bg-black/45 w-screen flex justify-center items-center">
                        <div className="bg-white w-100 h-40 border border-neutral-200 shadow-lg rounded-lg flex flex-col gap-2 justify-center items-center">
                            <img className="size-10" src={successLogo} alt='' />
                            <h1>Registration is Success</h1>
                        </div>
                    </div>
            }
        </section>

    )
}