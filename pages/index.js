
/********************************************************************************* 
*  BTI425 – Assignment 6 
* 
*  I declare that this assignment is my own work in accordance with Seneca's 
*  Academic Integrity Policy: 
*  
*  https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html 
*  
*  Name: Jerry Nwachi Student ID: 188159214_ Date: 11/4/2025 
* 
*  Vercel App (Deployed) Link:https://assignment6-bti-y5vs.vercel.app/
* 
********************************************************************************/ 

import { Row, Col, Image } from 'react-bootstrap';

export default function Home() {
  return (
    <div>
      <h1>Welcome to the Metropolitan Museum of Art</h1>
      <Image 
        src="https://upload.wikimedia.org/wikipedia/commons/3/30/Metropolitan_Museum_of_Art_%28The_Met%29_-_Central_Park%2C_NYC.jpg"
        alt="Metropolitan Museum of Art"
        fluid
        rounded
      />
      <Row className="mt-4">
        <Col lg={6}>
          <p>
            The <strong>Metropolitan Museum of Art</strong>, also known as &ldquo;The Met&rdquo;, is the largest art museum in the United States. 
            It is located in New York City and holds over two million works of art spanning 5,000 years of history.
          </p>
        </Col>
        <Col lg={6}>
          <p>
            Founded in 1870, the museum&rsquo;s mission is to bring art and culture to the public.
            European paintings, Egyptian artifacts, ancient sculptures, and modern art.
            Learn more on <a href="https://en.wikipedia.org/wiki/Metropolitan_Museum_of_Art" target="_blank" rel="noreferrer">Wikipedia</a>.
          </p>
        </Col>
      </Row>
    </div>
  );
}
