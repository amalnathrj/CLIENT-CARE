import React from 'react'
import Navbar from '../Components/Navbar'

const TicketDetails = () => {
    return (
        <>
            <Navbar />
            <div>

                <div className='bg-black vh-100 p-4'>
                    <div className='bg-black'>

                        <table
                            className="table table-dark table-hover rounded w-25 ms-4 mt-4"
                            style={{ borderRadius: "12px", overflow: "hidden" }}
                        >
                            <thead>
                                <tr>
                                    <th>Ticket ID</th>
                                    <th>Subject</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>123</td>
                                    <td>Technical issue</td>
                                    <td>
                                        <span className="badge bg-warning">In Progress</span>
                                    </td>
                                </tr>

                            </tbody>
                        </table>


                        <div

                            style={{ height: "70px" , marginTop : "150px" }}
                            className="bg-secondary d-flex align-items-center justify-content-center w-75 mx-auto rounded-2"
                        >

                            <p className="text-center m-0 fw-bold">
                                Hello Team, I am facing a technical issue on my laptop, please do the needful as soon as possible. Contact me: 7025155311

                            </p>


                        </div>

                        <div style={{
                            marginTop : "100px"
                        }} className=' d-flex justify-content-center align-items-center p-5 '>

                            <input style={{ height: "100px" }} className='form-control w-50 bg-dark text-secondary p-5 border-warning' type="text" />
                            <div>



                            </div>


                        </div>
                        <div className='d-flex justify-content-center align-items-center'>

                        <button className='btn btn-success'>Close</button> <button className='btn btn-warning ms-3'>Submit</button>
                        </div>





                    </div>
                </div>
            </div>
        </>
    )
}

export default TicketDetails