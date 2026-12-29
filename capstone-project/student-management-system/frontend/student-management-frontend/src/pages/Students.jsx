import CrudPage from '../components/CrudPage';
const fields = [
  { key: 'rollNumber', label: 'Roll Number', required: true },
  { key: 'name', label: 'Name', required: true },
  { key: 'email', label: 'Email', type: 'email', required: true },
  { key: 'department', label: 'Department', required: true },
  { key: 'semester', label: 'Semester', type: 'number', min: 1, max: 8, required: true },
  { key: 'phone', label: 'Phone' },
  { key: 'address', label: 'Address' },
];
const columns = [
  { key: 'rollNumber', label: 'Roll No.' }, { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' }, { key: 'department', label: 'Dept.' },
  { key: 'semester', label: 'Sem.' }, { key: 'phone', label: 'Phone' },
];
export default function Students() {
  return <CrudPage title="Students" resource="students" fields={fields} columns={columns}
    searchKeys={['name', 'rollNumber', 'department', 'email']} />;
}
