class ApiResponse{
    constructor(statuscode,data,message="Success"){
        this.statuscode=statuscode;
        this.data=data;
        this.message=this.message;
        this.success=statuscode<400;
    }
}

export{ApiResponse};   