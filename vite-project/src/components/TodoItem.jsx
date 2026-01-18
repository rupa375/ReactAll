function TodoItem() {
  return (
    <div className="container text-center">
      <div className="row kg-row">
        <div className="col-6">
         DSA practice
        </div>
        <div className="col-4">
          5/10/2025
        </div>
        <div className="col-2">
          <button type="button" className="btn btn-danger kg-button">Delete</button>
        </div>
      </div>
    </div>
  );
}

export default TodoItem;
