import React from 'react'
import { Container, Table } from 'react-bootstrap'

export default function Completed() {
  return (
    <>
    <Container className="pb-5 mt-5">
            <h5 className="fw-bold mb-4 text-center">Today's Completed Tasks</h5>
            <hr className="my-4" />
            <Table striped bordered hover responsive>
              <thead className="table-secondary">
                <tr>
                  <th>S.No</th>
                  <th>Task Id</th>
                  <th>Task</th>
                  <th>Date/Time</th>
                  <th>Deadline</th>
                  <th>Status</th>
                  <td>Change Status</td>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>T123</td>
                  <td>Cart Item</td>
                  <td>06/05/2025, 10:15 AM</td>
                  <td>07/05/2025, 12:00 AM</td>
                  <td className="text-success fw-bold">Pending</td>
                  <td>Change Status</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>T234</td>
                  <td>Create Order Panel</td>
                  <td>02/05/2025, 02:00 PM</td>
                  <td>07/05/2025, 12:00 AM</td>
                  <td className="text-success fw-bold">Pending</td>
                  <td>Change Status</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>T456</td>
                  <td>Update user design</td>
                  <td>03/05/2025, 03:20 PM</td>
                  <td>07/05/2025, 12:00 AM</td>
                  <td className="text-success fw-bold">Pending</td>
                  <td>Change Status</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>T456</td>
                  <td>Update user design</td>
                  <td>03/05/2025, 03:20 PM</td>
                  <td>07/05/2025, 12:00 AM</td>
                  <td className="text-success fw-bold">Pending</td>
                  <td>Change Status</td>
                </tr>
              </tbody>
            </Table>
          </Container>
    </>
  )
}
