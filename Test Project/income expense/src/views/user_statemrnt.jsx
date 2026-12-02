export default function UserStatement() {
  return (
    <>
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
                                      
                                        <form  id="userForm">
                                            <div className="row">
                                                <div className="col-sm-4">
                                                    <select name="type" id="type" className="form-control">
                                                        <option value="0">All</option>
                                                        <option value="custome">Custome</option>
                                                    </select>
                                                </div>

                                                <div className="col-sm-4">
                                                    <input type="date" name="from" id="from" className="form-control" />
                                                </div>

                                                <div className="col-sm-4">
                                                    <input type="date" name="to" id="to" className="form-control" />
                                                </div>
                                                <button id="addNew" className="btn btn-info  m-3">Add New Transaction</button>
                                            </div>
                                         </form>

                                            <div className="table-responsive" id="print_araa">
                                             <img width="80%" height="200px" src="../png.png" style={{marginLeft: '50px'}} />
                                                <table className="table" id="userTable">
                                                    <thead>
                                                  
                                                    </thead>

                                                  <tbody>
                                                    

                                                  </tbody>

                                                </table>
                                                
                                                <button className="btn btn-success" id="print_statement"><i className="fa fa-print"></i>Print</button>
                                                <button className="btn btn-info" id="export_statement"><i className="fa fa-file"></i>Export</button>
                                            </div>
                                        </div>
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
