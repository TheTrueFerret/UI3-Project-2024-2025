



export default function EmployeePage({ params }: { params: { id: string } }) {
  return (
    <div>
      <h1>Employee Page</h1>
      <p>Employee ID: {params.id}</p>
    </div>
  );
}

