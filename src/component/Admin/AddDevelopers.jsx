import React from "react";
import { useState } from "react";
import { Container, Form, Row, Col, Button } from "react-bootstrap";

export default function AddDevelopers() {
  const [validated, setValidated] = useState(false);

  const handleSubmit = (event) => {
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
    }

    setValidated(true);
  };

  return (
    <>
      <Container className="pb-5 mt-5">
        <h5 className="fw-bold mb-4 text-center">Add Developers</h5>
        <hr className="my-4" />

        <Form noValidate validated={validated} onSubmit={handleSubmit}>
          <Row className="mb-2">
            <Form.Group as={Col} md="12" controlId="validationCustom01">
              <Form.Label>
                Developer Id <span style={{ color: "red" }}>*</span>
              </Form.Label>
              <Form.Control
                required
                type="text"
                placeholder="Enter Developer Id"
              />
            </Form.Group>

            <Form.Group as={Col} md="12" controlId="validationCustomUsername">
              <Form.Label>
                Full Name <span style={{ color: "red" }}>*</span>
              </Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter Developer Full Name"
                aria-describedby="inputGroupPrepend"
                required
              />
            </Form.Group>
          </Row>
          <Row className="mb-3">
            <Form.Group as={Col} md="12" controlId="validationCustom03">
              <Form.Label>
                Email <span style={{ color: "red" }}>*</span>
              </Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter Developer Email"
                required
              />
            </Form.Group>
            <Form.Group as={Col} md="12" controlId="validationCustom04">
              <Form.Label>
                Phone <span style={{ color: "red" }}>*</span>
              </Form.Label>
              <Form.Control
                type="tel"
                placeholder="Enter Developer Phone Number"
                required
                pattern="[0-9]{10}"
                maxLength={10}
              />
            </Form.Group>
            <Form.Group as={Col} md="12" controlId="validationCustom05">
              <Form.Label>
                Role <span style={{ color: "red" }}>*</span>
              </Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter Developer Role"
                required
              />
            </Form.Group>
          </Row>

          <Button type="submit">Add</Button>
        </Form>
      </Container>
    </>
  );
}
