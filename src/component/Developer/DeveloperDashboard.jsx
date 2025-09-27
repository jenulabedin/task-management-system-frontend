import React from "react";
import { Container, Row, Col, Card, Table } from "react-bootstrap";

export default function DeveloperDashboard() {
  return (
    <>
      <Container className="pb-5">
        <Row
          className="mb-4 text-center"
          style={{ fontFamily: "DM Sans", fontWeight: "bold" }}>
          <Col md={4}>
            <Card className="shadow-lg m-4 border-danger border-3 rounded-4">
              <Card.Body className="text-danger">
                <Card.Title>Panding Task</Card.Title>
                <h2 className="">15</h2>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="shadow-lg m-4 border-warning border-3 rounded-4 ">
              <Card.Body className="text-warning fw-bold">
                <Card.Title>Progress Task</Card.Title>
                <h2 className="">10</h2>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="shadow-lg m-4 border-success border-3 rounded-4">
              <Card.Body className="text-success fw-bold">
                <Card.Title>Completed Task</Card.Title>
                <h2 className="text-success">5</h2>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <hr className="my-4" />
        {/* Table */}
        <h5 className="fw-bold mb-4 text-center">Today's Pending Tasks</h5>
        <Table striped bordered hover responsive>
          <thead className="table-secondary">
            <tr>
              <th>S.No</th>
              <th>Task Id</th>
              <th>Task</th>
              <th>Date/Time</th>
              <th>Deadline</th>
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
              <td className="text-danger fw-bold">Pending</td>
            </tr>
            <tr>
              <td>2</td>
              <td>T234</td>
              <td>Create Order Panel</td>
              <td>02/05/2025, 02:00 PM</td>
              <td>07/05/2025, 12:00 AM</td>
              <td className="text-danger fw-bold">Pending</td>
            </tr>
            <tr>
              <td>3</td>
              <td>T456</td>
              <td>Update user design</td>
              <td>03/05/2025, 03:20 PM</td>
              <td>07/05/2025, 12:00 AM</td>
              <td className="text-danger fw-bold">Pending</td>
            </tr>
            <tr>
              <td>4</td>
              <td>T456</td>
              <td>Update user design</td>
              <td>03/05/2025, 03:20 PM</td>
              <td>07/05/2025, 12:00 AM</td>
              <td className="text-danger fw-bold">Pending</td>
            </tr>
          </tbody>
        </Table>
      </Container>
    </>
  );
}
