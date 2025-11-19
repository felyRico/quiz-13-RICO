import { useRouter } from 'next/router';
import { Card, Breadcrumb, Button } from 'antd';

export default function StudentDetail() {
  const router = useRouter();
  const { id } = router.query;

  const dummyDetails = {
    name: `Student ${id}`,
    nis: `NIS${id}`,
    age: 18,
    class_name: `Class ${id}`,
    major: `Major ${id}`,
    address: `Dummy Address for Student ${id}`,
    phone: `+123456789${id}`,
    email: `student${id}@example.com`,
  };

  if (!id) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ padding: 24 }}>
      <Breadcrumb style={{ marginBottom: 16, backgroundColor: 'white', padding: '8px 16px', borderRadius: '4px' }}>
        <Breadcrumb.Item href="/" style={{ color: 'black' }}>Home</Breadcrumb.Item>
        <Breadcrumb.Item href="/students" style={{ color: 'black' }}>Students</Breadcrumb.Item>
        <Breadcrumb.Item style={{ color: 'black' }}>Detail</Breadcrumb.Item>
      </Breadcrumb>
      <Button onClick={() => router.back()} style={{ marginBottom: 16 }}>
        Back
      </Button>
      <h1>Student Detail</h1>
      <Card title={`Details for Student ID: ${id}`} style={{ width: 400 }}>
        <p><strong>Name:</strong> {dummyDetails.name}</p>
        <p><strong>NIS:</strong> {dummyDetails.nis}</p>
        <p><strong>Age:</strong> {dummyDetails.age}</p>
        <p><strong>Class:</strong> {dummyDetails.class_name}</p>
        <p><strong>Major:</strong> {dummyDetails.major}</p>
        <p><strong>Address:</strong> {dummyDetails.address}</p>
        <p><strong>Phone:</strong> {dummyDetails.phone}</p>
        <p><strong>Email:</strong> {dummyDetails.email}</p>
      </Card>
    </div>
  );
}
