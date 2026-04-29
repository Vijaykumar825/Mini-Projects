const employeeData = [
    {
        id: 1,
        firstName: "Priya",
        lastName: "Prabhu",
        email: "priya.prabhu@xyz.com",
        phone: "9876543210",
        department: "Engineering",
        designation: "Software Engineer",
        salary: 850000,
        joinDate: "2021-03-15",
        status: "Active"
    },
    {
        id: 2,
        firstName: "Arjun",
        lastName: "Sharma",
        email: "arjun.sharma@xyz.com",
        phone: "9876543211",
        department: "Marketing",
        designation: "Marketing Executive",
        salary: 620000,
        joinDate: "2020-07-01",
        status: "Active"
    },
    {
        id: 3,
        firstName: "Neha",
        lastName: "Kapoor",
        email: "neha.kapoor@xyz.com",
        phone: "9876543212",
        department: "HR",
        designation: "HR Executive",
        salary: 550000,
        joinDate: "2019-11-20",
        status: "Active"
    },
    {
        id: 4,
        firstName: "Rahul",
        lastName: "Verma",
        email: "rahul.verma@xyz.com",
        phone: "9876543213",
        department: "Finance",
        designation: "Financial Analyst",
        salary: 720000,
        joinDate: "2022-01-10",
        status: "Active"
    },
    {
        id: 5,
        firstName: "Sneha",
        lastName: "Prasad",
        email: "sneha.prasad@xyz.com",
        phone: "9876543214",
        department: "Operations",
        designation: "Operations Manager",
        salary: 950000,
        joinDate: "2018-06-05",
        status: "Active"
    },
    {
        id: 6,
        firstName: "Vikram",
        lastName: "Raj",
        email: "vikram.raj@xyz.com",
        phone: "9876543215",
        department: "Engineering",
        designation: "Senior Developer",
        salary: 1100000,
        joinDate: "2017-09-12",
        status: "Active"
    },
    {
        id: 7,
        firstName: "Ananya",
        lastName: "Singh",
        email: "ananya.singh@xyz.com",
        phone: "9876543216",
        department: "Marketing",
        designation: "Content Strategist",
        salary: 580000,
        joinDate: "2023-02-28",
        status: "Inactive"
    },
    {
        id: 8,
        firstName: "Karthik",
        lastName: "Rajan",
        email: "karthik.rajan@xyz.com",
        phone: "9876543217",
        department: "Finance",
        designation: "Accounts Manager",
        salary: 800000,
        joinDate: "2020-04-17",
        status: "Active"
    },
    {
        id: 9,
        firstName: "Divya",
        lastName: "Kumar",
        email: "divya.kumar@xyz.com",
        phone: "9876543218",
        department: "HR",
        designation: "Talent Acquisition Lead",
        salary: 690000,
        joinDate: "2021-08-22",
        status: "Inactive"
    },
    {
        id: 10,
        firstName: "Ravi",
        lastName: "Teja",
        email: "ravi.teja@xyz.com",
        phone: "9876543219",
        department: "Operations",
        designation: "Logistics Coordinator",
        salary: 450000,
        joinDate: "2022-11-05",
        status: "Active"
    },
    {
        id: 11,
        firstName: "Meera",
        lastName: "Krishnan",
        email: "meera.krishnan@xyz.com",
        phone: "9876543220",
        department: "Engineering",
        designation: "QA Engineer",
        salary: 600000,
        joinDate: "2021-05-19",
        status: "Active"
    },
    {
        id: 12,
        firstName: "Suresh",
        lastName: "Babu",
        email: "suresh.babu@xyz.com",
        phone: "9876543221",
        department: "Finance",
        designation: "Tax Consultant",
        salary: 750000,
        joinDate: "2019-03-30",
        status: "Inactive"
    },
    {
        id: 13,
        firstName: "Lakshmi",
        lastName: "Chandran",
        email: "lakshmi.chandran@xyz.com",
        phone: "9876543222",
        department: "Marketing",
        designation: "Brand Manager",
        salary: 920000,
        joinDate: "2018-10-14",
        status: "Active"
    },
    {
        id: 14,
        firstName: "Amit",
        lastName: "Joshi",
        email: "amit.joshi@xyz.com",
        phone: "9876543223",
        department: "Operations",
        designation: "Supply Chain Analyst",
        salary: 630000,
        joinDate: "2020-12-01",
        status: "Active"
    },
    {
        id: 15,
        firstName: "Pooja",
        lastName: "Ghosh",
        email: "pooja.ghosh@xyz.com",
        phone: "9876543224",
        department: "Engineering",
        designation: "DevOps Engineer",
        salary: 1050000,
        joinDate: "2018-01-25",
        status: "Active"
    }
];

if (typeof window !== 'undefined') {
    window.initialEmployeeData = employeeData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { employeeData };
}
