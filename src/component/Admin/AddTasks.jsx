import { useState } from "react";
import { Container, Form, Row, Col, Button } from "react-bootstrap";

export default function AddTasks() {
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
        <h5 className="fw-bold mb-4 text-center">Add Tasks</h5>
        <hr className="my-4" />

        <Form noValidate validated={validated} onSubmit={handleSubmit}>
          <Row className="mb-2">
            <Form.Group as={Col} md="12" controlId="validationCustom01">
              <Form.Label>
                Task Id <span style={{ color: "red" }}>*</span>
              </Form.Label>
              <Form.Control required type="text" placeholder="Enter Id" />
            </Form.Group>

            <Form.Group as={Col} md="12" controlId="validationCustomUsername">
              <Form.Label>
                Task Title <span style={{ color: "red" }}>*</span>
              </Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter Task Title"
                aria-describedby="inputGroupPrepend"
                required
              />
            </Form.Group>
          </Row>
          <Row className="mb-3">
            <Form.Group as={Col} md="12" controlId="validationCustom03">
              <Form.Label>
                Title Description <span style={{ color: "red" }}>*</span>
              </Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter Title Description"
                required
              />
            </Form.Group>
            <Form.Group as={Col} md="12" controlId="validationCustom04">
              <Form.Label>
                Assign Developer <span style={{ color: "red" }}>*</span>
              </Form.Label>
              <Form.Control
                type="text"
                placeholder="Choose Developer"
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
