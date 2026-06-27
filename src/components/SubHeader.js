import { Container, Row, Col, Breadcrumb, BreadcrumbItem } from 'reactstrap';
import { Link } from 'react-router-dom';

const SubHeader = ({ current }) => {
    return (
        <Container>
            <Row>
                <Col>
                    <Breadcrumb>
                        <BreadcrumbItem>
                            <Link to="/">Home</Link>
                        </BreadcrumbItem>
                        <BreadcrumbItem active>{current}</BreadcrumbItem>
                    </Breadcrumb>
                    <h2>{current}</h2>
                    <hr />
                </Col>
            </Row>
        </Container>
    );
};

export default SubHeader;