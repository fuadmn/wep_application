export default function Users() {
  return (
    <>
<style>{`
  #show {
    width: 150px;
    height: 150px;
    border: solid 1px #744547;
    border-radius: 50%;
    object-fit: cover;
  }
`}</style>


<div className="pcoded-main-container">
        <div className="pcoded-wrapper">
            <div className="pcoded-content">
                <div className="pcoded-inner-content">
                    

                    
                    <div className="main-body">
                        <div className="page-wrapper">
                           <div className="row">
                           <div className="col-xl-12">
                                    <div className="card">
                                        <div className="card-header">
                                            <h5>Basic Table</h5>
                                            <span className="d-block m-t-5">use class <code>table</code> inside table element</span>
                                        </div>
                                        <div className="card-block table-border-style">
                                            <div className="table-responsive">
                                                <button id="addNew" className="btn btn-info float-right">Add New User</button>
                                                <table className="table" id="userTable">
                                                    <thead>
                                                      
                                                    </thead>

                                                  <tbody>
                                                    

                                                  </tbody>

                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                           </div>


 <div className="modal" tabIndex="-1" role="dialog" id="expenseModal">
  <div className="modal-dialog" role="document">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title">Modal title</h5>
        <button type="button" className="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <form id="expenseForm">
      <div className="modal-body">

        <input type="hidden" name="update_id" id="update_id" />

        <div className="row">

<div className="col-sm-12">
<div className="alert alert-success d-none" role="alert">
  A simple success alert—check it out!
</div>
<div className="alert alert-danger d-none" role="alert">
  A simple danger alert—check it out!
</div>
        </div>
            <div className="col-sm-12">
                <div className="form-group">
                    <label htmlFor="">usernane</label>
                    <input type="text" name="usernane" id="usernane" className="form-control" />
                </div>
            </div>
            <div className="col-sm-12">
                <div className="form-group">
                    <label htmlFor="">Type</label>
                   <input type="password" name="password" id="password" className="form-control" />
                </div>
            </div>

              <div className="col-sm-12">
                <div className="form-group">
                    <label htmlFor="">Imagre</label>
                    <input type="file" name="image" id="image" className="form-control" />
                </div>
            </div>

            <div className="col-sm-12">
                <div className="form-group">

                 
                </div>

                <div className="row">
                  <div className="col-sm-3"></div>
                  <div className="col-sm-8">
                    <div className="form-group justify-content-center">
                    
                     <img id="show" />

                    </div>
                  </div>
                </div>
            </div>
        </div>
      
      </div>
      <div className="modal-footer">
        <button type="submit" className="btn btn-primary">Save changes</button>
        <button type="button" className="btn btn-secondary" data-dismiss="modal">Close</button>
      </div>
         </form>
    </div>
  </div>
</div>


                        </div>
                    </div>
                </div>
            </div>
        </div>
</div>
    </>
  );
}
