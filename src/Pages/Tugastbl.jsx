import React from "react";
import { Table } from "react-bootstrap";


function Tabel() {
    const data2 = [

        
        { id: 1, nama_lengkap: "nugraha fadhil", username: "fadhil" },
        { id: 1, nama_lengkap: "luminoir", username: "noir" },
        
        
    ]


    return (

        <>
            <div style={{ width: "400px", marginLeft: "10%" }}>
                <h5>
                    TABEL
                </h5>
                <Table striped bordered hover>
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>full name</th>
                            <th>Username</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data2.map((item) => (
                          <tr>
                            <td>{item.id}</td>
                            <td>{item.nama_lengkap}</td>
                            <td>{item.username}</td>
                          </tr>
                        ))}
                       
                    </tbody>
                </Table>
            </div>
        </>
    )

}


export default Tabel