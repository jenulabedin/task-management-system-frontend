import React from 'react'
import { Container, Table } from 'react-bootstrap'

export default function AllDevelopers() {
  return (
    <>
    <Container className="pb-5 mt-5">
        <h5 className="fw-bold mb-4 text-center">Today's Pending Tasks</h5>
        <hr className="my-4" />
        <Table striped bordered hover responsive>
          <thead className="table-secondary">
            <tr>
              <th>Dev Id</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Joining Date </th>
              <th>Total Tasks</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>D232</td>
              <td>Vijeta</td>
              <td>vijeta@gmail</td>
              <td>3487374878</td>
              <td>Developer</td>
              <td>07/02/2025</td>
              <td>10 Completed</td>
            </tr>
            <tr>
              <td>D589</td>
              <td>Sunil</td>
              <td>sunil@gmail.com</td>
              <td>9111778710</td>
              <td>Mern Developer</td>
              <td>01/01/2025</td>
              <td>15 Completed</td>
            </tr>
            <tr>
              <td>D654</td>
              <td>Rhul</td>
              <td>rahul@gamil.com</td>
              <td>482964962</td>
              <td>MIS</td>
              <td>01/04/2025</td>
              <td>3 Completed</td>
            </tr>
            <tr>
              <td>D563</td>
              <td>Vikas</td>
              <td>vikas@gmail.com</td>
              <td>82868947</td>
              <td>Data Entery</td>
              <td>05/03/2025</td>
              <td>2 Completed</td>
            </tr>
          </tbody>
        </Table>
      </Container>
    
    </>
  )
}
