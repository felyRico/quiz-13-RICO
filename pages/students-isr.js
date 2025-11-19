import { Table } from 'antd';

const { Column } = Table;

export default function StudentsISR({ students, lastUpdatedAt }) {
  return (
    <div style={{ padding: 24 }}>
      <h1>Students (ISR)</h1>
      <p>This page automatically regenerates every 30 seconds.</p>
      <p>Last updated at: {new Date(lastUpdatedAt).toLocaleString()}</p>
      <Table dataSource={students} rowKey="id" pagination={{ pageSize: 10 }}>
        <Column title="Name" dataIndex="name" key="name" sorter={(a, b) => a.name.localeCompare(b.name)} />
        <Column title="NIS" dataIndex="nis" key="nis" />
        <Column title="Age" dataIndex="age" key="age" sorter={(a, b) => (a.age || 0) - (b.age || 0)} />
        <Column title="Class" dataIndex="class_name" key="class_name" sorter={(a, b) => (a.class_name || '').localeCompare(b.class_name || '')} />
        <Column title="Major" dataIndex="major" key="major" />
      </Table>
    </div>
  );
}

export async function getStaticProps() {
  try {
    const res = await fetch('https://course.summitglobal.id/students');
    const data = await res.json();
    const students = Array.isArray(data) ? data : data.body ? data.body.data : [];
    return {
      props: {
        students: students.slice(0, 10),
        lastUpdatedAt: new Date().toISOString(),
      },
      revalidate: 30,
    };
  } catch (error) {
    console.error('Failed to fetch students', error);
    return {
      props: {
        students: [],
        lastUpdatedAt: new Date().toISOString(),
      },
      revalidate: 30,
    };
  }
}
