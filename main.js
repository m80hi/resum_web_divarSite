let searchKey = {

}



function newAdsItem() {
    let newAds = document.getElementById("add-ads-item");
    newAds.style.display = "block";

}


function closeWindow() {
    let close = document.getElementById("add-ads-item");
    close.style.display = "none";
}

window.onload = function () {
    let muck1 = new House("60 متر نوساز  دو خواب", "http://127.0.0.1:5500/src/images/1.webp", "آژانس املاک جنت آباد جنوبی", "buy", "house", "الهیه", 12000000000, 400, 2, 1340, 4, true, true, true);
    let muck2 = new House("شهرک اکباتان 120 متر", "http://127.0.0.1:5500/src/images/2.webp", "مشاوران اکباتان", "rent", "house", "کهریزک", 6000000000, 200, 2, 1340, 4, true, true, true);
    Househandler.addData(muck1);
    Househandler.addData(muck2);
    fillLocation();
    fillData(Househandler.getDataList());
}

function clear() {
    form['title'].value = "";
    form['image'].value = "";
    form['agency'].value = "";
    form['adsType'].value = "";
    form['houseType'].value = "";
    form['location'].value = "";
    form['price'].value = "";
    form['area'].value = "";
    form['roomCount'].value = "";
    form['year'].value = "";
    form['floor'].value = "";
    form['warehouse'].value = "";
    form['parking'].value = "";
}


function fillData(dataList) {
    let template = document.getElementById("a-template").innerHTML;
    let holder = document.getElementById("main-holder");
    holder.innerHTML = "";
    for (let i = 0; i < dataList.length; i++) {
        let currentIntemTemplate = template;
        currnen = dataList[i];
        currentIntemTemplate = currentIntemTemplate.replace("__TITLE__", currnen.title);
        currentIntemTemplate = currentIntemTemplate.replace("__IMG__", currnen.image);
        currentIntemTemplate = currentIntemTemplate.replace("__AGENCY__", currnen.agency);
        currentIntemTemplate = currentIntemTemplate.replace("__PRICE__", currnen.price);
        currentIntemTemplate = currentIntemTemplate.replace("__AREA__", currnen.area);
        holder.innerHTML += currentIntemTemplate;
    }

}

function creatNewAds() {
    let form = document.getElementById("form-item");
    //چرا در شرط زیر تایع با علامت تعجب امده است
    if (!isValidForm()) {
        return;
    }

    let house = new House(
        form['title'].value,
        form['image'].value,
        form['agency'].value,
        form['adsType'].value,
        form['houseType'].value,
        form['location'].value,
        Number(form['price'].value),
        Number(form['area'].value),
        Number(form['roomCount'].value),
        Number(form['year'].value),
        Number(form['floor'].value),
        Boolean(form['warehouse'].value),
        Boolean(form['elevator'].value),
        Boolean(form['parking'].value)
    )
    Househandler.addData(house);
    fillData(Househandler.getDataList());
    closeWindow();
}

function isValidForm() {
    let form = document.getElementById("form-item");

    if (form['title'].value == '') {
        alert("لطفا عنوان آگهی را وارد کنید");
        return false;
    }

    if (form['image'].value == '') {
        alert("لطفا آدرس تصویر را وارد کنید");
        return false;
    }

    if (form['agency'].value == '') {
        alert("لطفا آژانس املاکی را وارد کنید");
        return false;
    }

    if (form['adsType'].value == '') {
        alert("لطفا نوع آگهی را وارد کنید");
        return false;
    }

    if (form['houseType'].value == '') {
        alert("لطفا نوع ملک را وارد کنید");
        return false;
    }

    if (form['location'].value == '0') {
        alert("لطفا محل را وارد کنید");
        return false;
    }

    if (form['area'].value == '') {
        alert("لطفا متراژ را وارد کنید");
        return false;
    }

    if (form['roomCount'].value == '') {
        alert("لطفا تعداد اتاق را وارد کنید");
        return false;
    }

    if (form['year'].value == '') {
        alert("لطفا سال ساخت را وارد کنید");
        return false;
    }

    if (form['floor'].value == '') {
        alert("لطفا تعداد طبقه را وارد کنید");
        return false;
    }

    if (form['price'].value == '') {
        alert("لطفا قیمت را وارد کنید");
        return false;
    }

    return true;

}

//این تابع زیر رو اشکال دارم
function fillLocation() {
    let locaions = ["شهرک غرب", "الهیه", "منیریه", "سعیدیه", "پاسداران", "کهریزک", "دریند", "ولنجک"];
    let element = document.getElementsByClassName("locations");
    for (ele of element) {
        for (loc of locaions) {
            ele.innerHTML += "<option value='" + loc + "'>" + loc + "</option>";
        }
    }
}


function search() {
    let result = Househandler.getDataList().slice(0);
    key = searchKey;
    for (let i = 0; i < result.length; i++) {

        if (key.adsType != undefined && result[i].adsType.toLowerCase().indexOf(key.adsType.toLowerCase()) < 0) {
            result.splice(i, 1);
            i--;
            continue;
        }

        if (key.houseType != undefined && result[i].houseType.toLowerCase().indexOf(key.houseType.toLowerCase()) < 0) {
            result.splice(i, 1);
            i--;
            continue;
        }

        if (key.locaions !=undefined && result[i].location.toLowerCase().indexOf(key.locaions.toLowerCase()) < 0) {
            result.splice(i, 1);
            i--;
            continue;
        }

        if (key.minPrice != undefined && result[i].price <= key.minPrice-1) {
            result.splice(i, 1);
            i--;
            continue;
        }

        if (key.maxPrice != undefined && result[i].price >= key.MaxPrice+1) {
            result.splice(i, 1);
            i--;
            continue;
        }

        if (key.minArea != undefined && result[i].area <= key.minAre) {
            result.splice(i, 1);
            i--;
            continue;
        }

        if (key.maxArea != undefined && result[i].area >= key.maxArea) {
            result.splice(i, 1);
            i--;
            continue;
        }

    }

    return fillData(result)

}

function changeFilter(ele, key, value) {
    switch (key) {
        case 'adsType':
            searchKey.adsType = value;
            for (let i = 0; i < ele.parentNode.children.length; i++) {
                ele.parentNode.children[i].style.color = "#808080";
            }
            ele.style.color = "#000";
            break;

        case 'houseType':
            searchKey.houseType = value;
            for (let i = 0; i < ele.parentNode.children.length; i++) {
                ele.parentNode.children[i].style.color = "#808080";
            }
            ele.style.color = "#000";
            break;

        case 'location':
            searchKey.locaions = ele.value;
            break;


        case 'minPrice':
            searchKey.minPrice = ele.value;
            break;

        case 'maxPrice':
            searchKey.maxPrice = ele.value;
            break;

        case 'minArea':
            searchKey.minArea = ele.value;
            break;

        case 'maxArea':
            searchKey.maxArea = ele.value;
            break;
    }
}






// کد تمرینی
// window.onload = function () {
//     let muck1 = new House("123456", "654321");
//     Househandler.addData(muck1);
//     fillData();
// }

// function fillData() {
//     let templat = document.getElementById("a-template").innerHTML;
//     let holder = document.getElementById("main-holder");
//     for (let i = 0; i < Househandler.getDataList().length; i++) {
//         currenItem = Househandler.getDataList()[i];
//         templat = templat.replace("__TITLE__", currenItem.title);
//         templat = templat.replace("__AGENCY__", currenItem.agency);
//     }
//     holder.innerHTML +=templat;
// }










































































// let house1 = new House("123456","654321");
// let house2 = new House("123456","654321");
// Househandler.addData(house1);
// Househandler.addData(house2);
// console.log(Househandler.getDataList());