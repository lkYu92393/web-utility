const datatableUtil = {
    firstNameList: ['Liam', 'Noah', 'Oliver', 'James', 'Elijah', 'Mateo', 'Theodore', 'Henry', 'Lucas', 'William'],
    lastNameList: ['Smith', 'Johnson', 'Brown', 'Jones', 'Miller', 'Davis', 'Martinez', 'Lopez', 'Thomas', 'Moore'],
    columns: [
        { data: 'id', title: 'ID', visible: false },
        { data: 'firstName', title: 'First Name', visible: false },
        { data: 'lastName', title: 'Last Name', visible: false },
        { data: (row) => { return `${row.firstName} ${row.lastName}` }, title: 'Name' },
        { data: 'age', title: 'Age' },
        { 
            data: 'salary', title: 'Salary', render: (data, type) => {
                const number = DataTable.render.number(',', '.', 2, '$').display(data)
                return number
            } 
        },
        { data: 'startDate', title: 'Start Date' },
        { data: 'endDate', title: 'End Date' },
    ],
    columnDefs: [
        { target: [3], orderData: [1,2]},
        { target: [5], className: 'dt-body-right' },
        { target: [6, 7], type: 'date-sort' },
    ],
    randomDateGen: (startYear) => {
        const year = (Math.round(Math.random() * 5) + startYear).toString()
        const month = (Math.round(Math.random() * 11) + 1).toString()
        const day = (Math.round(Math.random() * 27) + 1).toString()
        // const date = (year + (month.length == 1 ? '-0' : '-') + month + (day.length == 1 ? '-0':'-') + day)
        const date = year + '-' + month.padStart(2, '0') + '-' + day.padStart(2, '0')
        return date
    },
    dataSrcFunc: (noOfRecord) => {
        return Array(noOfRecord).fill().map((_, index) => {
            return {
                id: index,
                firstName: datatableUtil.firstNameList[Math.round(Math.random() * (datatableUtil.firstNameList.length-1))],
                lastName: datatableUtil.lastNameList[Math.round(Math.random() * (datatableUtil.lastNameList.length - 1))],
                age: Math.round(Math.random() * 30) + 30,
                salary: (Math.round(Math.random() * 30) + 18) * 1000,
                startDate: datatableUtil.randomDateGen(2011),
                endDate: datatableUtil.randomDateGen(2017),
            }
        })
    },
    convertToDate: (dateStr, format) => {
        switch (format) {
            case 'yyyy-MM-dd':
                const temp = dateStr.split('-')
                return new Date(`${temp[0]}-${temp[1]}-${temp[2]}`)
            default:
                return new Date(dateStr)
        }
    },
    pageJumpTool: () => {
        const pageJumpTool = document.createElement('div');
        const pageJumpLabel = document.createElement('label');
        pageJumpLabel.innerHTML = "Jump to page: ";
        pageJumpTool.append(pageJumpLabel);
        const pageJumpInput = document.createElement('input');
        pageJumpInput.style = `width:50px;`;
        pageJumpInput.id = `pageInput`;
        pageJumpInput.addEventListener('keypress', (ev) => {
            if (ev.keyCode === 13) {
                ev.preventDefault()
                datatablePageJumpButtonHandler()
            }
        })
        pageJumpTool.append(pageJumpInput);
        const pageJumpButton = document.createElement('input');
        pageJumpButton.style = `width:50px;`;
        pageJumpButton.setAttribute('type', 'button')
        pageJumpButton.id = `pageJumpButton`;
        pageJumpButton.value = `Go`;
        pageJumpButton.addEventListener('click', () => {
            let pageNo = parseInt(document.getElementById('pageInput').value);
    
            if (pageNo > datatableTarget.page.info().pages) {
                alert(`Number is larger than maximum page number. Aborted.`)
                return
            }
    
            datatableTarget.page(pageNo-1).draw(false);
            document.getElementById('pageInput').value = '';
        })
        pageJumpTool.append(pageJumpButton);

        return pageJumpTool
    }
}
datatableUtil.layoutSetting = {
    settingOne: {
        topStart: 'pageLength',
        topEnd: {
            'search':{
                placeholder: 'Search'
            }
        },
        bottomStart: 'info',
        bottomEnd: 'paging'
    },
    settingTwo: {
        top: {
            features: ['search']
        },
        topStart: 'pageLength',
        topEnd: datatableUtil.pageJumpTool(),
        bottomStart: 'info',
        bottomEnd: 'paging'
    },
};

class DataTableExamplePage {
    #host = null;
    #title = null;
    #pageEle = null;
    #datatableTarget = null;

    constructor(cssSelector) {
        const hostEle = document.querySelector(cssSelector);
        this.#host = hostEle;
        this.#title = "Datatable";
        this.#createPageEle();
    }

    #createPageEle() {
        this.#pageEle = document.createElement('div');
        const containerEle = document.createElement('div');
        containerEle.className = 'section';
        containerEle.innerHTML = `
            <div>${this.#title}</div>
        `;

        const contentEle = document.createElement('div');
        contentEle.style = `display:grid;grid-template-columns:1fr 1fr 1fr`;
        const btnExampleOne = document.createElement('button');
        btnExampleOne.textContent = "Example 1";
        btnExampleOne.addEventListener('click', this.createDataTableOne)
        contentEle.append(btnExampleOne);
        const btnExampleTwo = document.createElement('button');
        btnExampleTwo.textContent = "Example 2";
        btnExampleTwo.addEventListener('click', this.createDataTableTwo)
        contentEle.append(btnExampleTwo);
        containerEle.appendChild(contentEle);

        const tableDiv = document.createElement('div');
        tableDiv.id = "dataTableDiv";
        containerEle.appendChild(tableDiv);

        this.#pageEle.appendChild(containerEle);
    }

    #datatableSettingChange() {
        $.extend($.fn.dataTable.ext.type.order, {
            "date-sort-asc": function (val_1, val_2) {
                const temp_1 = datatableUtil.convertToDate(val_1, 'yyyy-MM-dd')
                const temp_2 = datatableUtil.convertToDate(val_2, 'yyyy-MM-dd')
                return temp_1 > temp_2 ? 1 : -1
            },
            "date-sort-desc": function (val_1, val_2) {
                const temp_1 = datatableUtil.convertToDate(val_1, 'yyyy-MM-dd')
                const temp_2 = datatableUtil.convertToDate(val_2, 'yyyy-MM-dd')
                return temp_1 > temp_2 ? -1 : 1
            }
        });
        $.fn.DataTable.ext.pager.numbers_length = 3;
    }

    createDataTableOne() {
        const tgtEle = document.getElementById('dataTableDiv');
        tgtEle.innerHTML = `<table id="exampleTable"><thead><tr></tr></thead></table>`;
        document.querySelector('#exampleTable thead tr').innerHTML = datatableUtil.columns.map(item => `<th></th>`).join('');

        new DataTable('#exampleTable', {
            layout: datatableUtil.layoutSetting.settingOne,
            autoWidth: true,
            initComplete: () => {},
            data: datatableUtil.dataSrcFunc(200),
            columns: datatableUtil.columns,
            columnDefs: datatableUtil.columnDefs,
            scrollCollapse: true,
            scrollY: '400px'
        })
    }

    createDataTableTwo() {
        const tgtEle = document.getElementById('dataTableDiv');
        tgtEle.innerHTML = `<table id="exampleTable"><thead><tr></tr></thead></table>`;
        document.querySelector('#exampleTable thead tr').innerHTML = datatableUtil.columns.map(item => `<th></th>`).join('');

        new DataTable('#exampleTable', {
            layout: datatableUtil.layoutSetting.settingTwo,
            autoWidth: true,
            initComplete: () => {},
            data: datatableUtil.dataSrcFunc(200),
            columns: datatableUtil.columns,
            columnDefs: datatableUtil.columnDefs,
            scrollCollapse: true,
            scrollY: '400px'
        })
    }

    attach() {
        document.querySelector('title').textContent = this.#title;
        loadStyleSheet('https://cdn.datatables.net/2.1.4/css/dataTables.dataTables.css');
        loadScript('https://code.jquery.com/jquery-3.7.1.slim.min.js', () => {
            loadScript('https://cdn.datatables.net/2.1.5/js/dataTables.min.js', () => {
                this.#host.appendChild(this.#pageEle);
                this.#datatableSettingChange();
            });
        });
        history.pushState({}, null, "#datatableExample")
    }

    detach() {
        this.#host.innerHTML = '';
    }
}

classPage.datatableExample = DataTableExamplePage;