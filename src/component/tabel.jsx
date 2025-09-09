import React from "react";
import { Table } from "react-bootstrap";


function Tabel() {
    const data2 = [

        
        { id: 1, nama_lengkap: "nugraha fadhil", nama_belakang: "fadhil", username: "fadhil" },
        { id: 1, nama_lengkap: "luminoir", nama_belakang: "noir", username: "noir" },
        { id: 1, nama_lengkap: "moreyyntamm", nama_belakang: "reno", username: "rentyam" },
        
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
                            <th>#</th>
                            <th>full name</th>
                            <th>Last Name</th>
                            <th>Username</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data2.map((item) => (
                          <tr>
                            <td>{item.id}</td>
                            <td>{item.nama_lengkap}</td>
                            <td>{item.nama_belakang}</td>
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