class Househandler{
    static dataList = new Array();

    static getDataList(){
        return this.dataList;
    }

    static addData(house){
        if(this.dataList==null){
            this.dataList=Array();
        }

        this.dataList.push(house);
    }
}