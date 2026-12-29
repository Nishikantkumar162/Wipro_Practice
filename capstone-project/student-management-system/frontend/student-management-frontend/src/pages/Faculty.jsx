import CrudPage from '../components/CrudPage';
const fields = [
  { key: 'name', label: 'Name', required: true },
  { key: 'email', label: 'Email', type: 'email', required: true },
  { key: 'department', label: 'Department', required: true },
  { key: 'designation', label: 'Designation', required: true },
  { key: 'subject', label: 'Subject', required: true },
];
const columns = fields.map((f) => ({ key: f.key, label: f.label }));
export default function Faculty() {
  return <CrudPage title="Faculty" resource="faculty" fields={fields} columns={columns}
    searchKeys={['name', 'department', 'subject']} />;
}
