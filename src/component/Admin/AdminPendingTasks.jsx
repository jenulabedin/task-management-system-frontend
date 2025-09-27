import React from "react";
import { Container, Table } from "react-bootstrap";

export default function AdminPendingTasks() {
  return (
    <>
      <Container className="pb-5 mt-5">
        <h5 className="fw-bold mb-4 text-center">Today's Pending Tasks</h5>
        <hr className="my-4" />
        <Table striped bordered hover responsive>
          <thead className="table-secondary">
            <tr>
              <th>S.No</th>
              <th>Task Id</th>
              <th>Task</th>
              <th>Date/Time</th>
              <th>Deadline</th>
              <th>Dev Id</th>
              <th>Dev Name</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>T123</td>
              <td>Cart Item</td>
              <td>06/05/2025, 10:15 AM</td>
              <td>07/05/2025, 12:00 AM</td>
              <td>D232</td>
              <td>Sunil</td>
              <td className="text-danger fw-bold">Pending</td>
            </tr>
            <tr>
              <td>2</td>
              <td>T234</td>
              <td>Create Order Panel</td>
              <td>02/05/2025, 02:00 PM</td>
              <td>07/05/2025, 12:00 AM</td>
              <td>D589</td>
              <td>Vijeta</td>
              <td className="text-danger fw-bold">Pending</td>
            </tr>
            <tr>
              <td>3</td>
              <td>T456</td>
              <td>Update user design</td>
              <td>03/05/2025, 03:20 PM</td>
              <td>07/05/2025, 12:00 AM</td>
              <td>D962 </td>
              <td>Vikas</td>
              <td className="text-danger fw-bold">Pending</td>
            </tr>
            <tr>
              <td>4</td>
              <td>T456</td>
              <td>Update user design</td>
              <td>03/05/2025, 03:20 PM</td>
              <td>07/05/2025, 12:00 AM</td>
              <td>D420</td>
              <td>Manoj</td>
              <td className="text-danger fw-bold">Pending</td>
            </tr>
          </tbody>
        </Table>


        <Table striped bordered hover responsive className="">
          <thead className="table-secondary">
            <tr>
              <th>S.No</th>
              <th>Title</th>
              <th>Content</th>
              <th>Date/Time</th>
              <th>Edit</th>
              <th>Delete</th>
              <th>Dev Name</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>T123</td>
              <td>Cart Item</td>
              <td>06/05/2025, 10:15 AM</td>
              <td>07/05/2025, 12:00 AM</td>
              <td>D232</td>
              <td>Sunil</td>
              <td className="text-danger fw-bold">Pending</td>
            </tr>
            <tr>
              <td>2</td>
              <td>T234</td>
              <td>Create Order Panel</td>
              <td>02/05/2025, 02:00 PM</td>
              <td>07/05/2025, 12:00 AM</td>
              <td>D589</td>
              <td>Vijeta</td>
              <td className="text-danger fw-bold">Pending</td>
            </tr>
            <tr>
              <td>3</td>
              <td>T456</td>
              <td>Update user design</td>
              <td>03/05/2025, 03:20 PM</td>
              <td>07/05/2025, 12:00 AM</td>
              <td>D962 </td>
              <td>Vikas</td>
              <td className="text-danger fw-bold">Pending</td>
            </tr>
            <tr>
              <td>4</td>
              <td>T456</td>
              <td>Update user design</td>
              <td>03/05/2025, 03:20 PM</td>
              <td>07/05/2025, 12:00 AM</td>
              <td>D420</td>
              <td>Manoj</td>
              <td className="text-danger fw-bold">Pending</td>
            </tr>
          </tbody>
        </Table>
      </Container>
    </>
  );
}
