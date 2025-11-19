import { Table, Button } from 'antd';
import { useRouter } from 'next/router';

const { Column } = Table;

export default function Students({ students }) {
  const router = useRouter();

  const handleViewDetail = (id) => {
    router.push(`/students/${id}`);
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Students</h1>
      <Table dataSource={students} rowKey="id" pagination={{ pageSize: 10 }}>
        <Column title="Name" dataIndex="name" key="name" sorter={(a, b) => a.name.localeCompare(b.name)} />
        <Column title="NIS" dataIndex="nis" key="nis" />
        <Column title="Age" dataIndex="age" key="age" sorter={(a, b) => (a.age || 0) - (b.age || 0)} />
        <Column title="Class" dataIndex="class_name" key="class_name" sorter={(a, b) => (a.class_name || '').localeCompare(b.class_name || '')} />
        <Column title="Major" dataIndex="major" key="major" />
        <Column
          title="Actions"
          key="actions"
          render={(_, record) => (
            <Button type="primary" onClick={() => handleViewDetail(record.id)}>
              View Detail
            </Button>
          )}
        />
      </Table>
    </div>
  );
}

export async function getServerSideProps() {
  try {
    const res = await fetch('https://course.summitglobal.id/students');
    const data = await res.json();
    const students = Array.isArray(data) ? data : data.body ? data.body.data : [];
    return {
      props: {
        students: students.slice(0, 10), // Limit to 10 students
      },
    };
  } catch (error) {
    console.error('Failed to fetch students', error);
    return {
      props: {
        students: [],
      },
    };
  }
}
