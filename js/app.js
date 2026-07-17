/* =============================================
   LEAVE MANAGEMENT SYSTEM - APPLICATION LOGIC
   Local Storage backed SPA
============================================= */

// ===== DATA LAYER =====
const DB = {
    init() {
        if (!localStorage.getItem('lms_initialized')) {
            const defaultStudents = [
          {
                    "id": 1,
                    "studentId": "711524BCS013",
                    "name": "ARUNA P",
                    "email": "arunap@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 2,
                    "studentId": "711524BCS014",
                    "name": "ARUNAGIRI T",
                    "email": "arunagirit@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 3,
                    "studentId": "711524BCS015",
                    "name": "ARUNJANANI K",
                    "email": "arunjananik@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 4,
                    "studentId": "711524BCS020",
                    "name": "BELCIA M",
                    "email": "belciam@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 5,
                    "studentId": "711524BCS023",
                    "name": "BOLLADA HEMA KRISHNA SRI",
                    "email": "bolladahemakrishnasri@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 6,
                    "studentId": "711524BCS025",
                    "name": "DEEPIKA R",
                    "email": "deepikar@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 7,
                    "studentId": "711524BCS026",
                    "name": "DEVADARSHINI P",
                    "email": "devadarshinip@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 8,
                    "studentId": "711524BCS034",
                    "name": "DHANU SRI S",
                    "email": "dhanusris@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 9,
                    "studentId": "711524BCS040",
                    "name": "DINESH A",
                    "email": "dinesha@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 10,
                    "studentId": "711524BCS044",
                    "name": "GANGA S",
                    "email": "gangas@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 11,
                    "studentId": "711524BCS047",
                    "name": "GOKUL S",
                    "email": "gokuls@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 12,
                    "studentId": "711524BCS049",
                    "name": "GURU PRASATH C",
                    "email": "guruprasathc@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 13,
                    "studentId": "711524BCS053",
                    "name": "HARISH K",
                    "email": "harishk@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 14,
                    "studentId": "711524BCS054",
                    "name": "HARRISON L",
                    "email": "harrisonl@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 15,
                    "studentId": "711524BCS056",
                    "name": "HASHINI R",
                    "email": "hashinir@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 16,
                    "studentId": "711524BCS058",
                    "name": "INDRAJIT M",
                    "email": "indrajitm@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 17,
                    "studentId": "711524BCS069",
                    "name": "JERMANUS YASIKA M",
                    "email": "jermanusyasikam@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 18,
                    "studentId": "711524BCS071",
                    "name": "JEYASRI P",
                    "email": "jeyasrip@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 19,
                    "studentId": "711524BCS072",
                    "name": "KARTHIKEYAN B",
                    "email": "karthikeyanb@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 20,
                    "studentId": "711524BCS076",
                    "name": "KAVIYARASU R",
                    "email": "kaviyarasur@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 21,
                    "studentId": "711524BCS077",
                    "name": "KEERTHANA V",
                    "email": "keerthanav@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 22,
                    "studentId": "711524BCS078",
                    "name": "KEERHIVASAN M",
                    "email": "keerhivasanm@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 23,
                    "studentId": "711524BCS088",
                    "name": "MANJUSRI V",
                    "email": "manjusriv@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 24,
                    "studentId": "711524BCS089",
                    "name": "MAYILARASI V",
                    "email": "mayilarasiv@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 25,
                    "studentId": "711524BCS094",
                    "name": "MOHAMMAD FARMAN",
                    "email": "mohammadfarman@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 26,
                    "studentId": "711524BCS095",
                    "name": "MUKESH S",
                    "email": "mukeshs@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 27,
                    "studentId": "711524BCS097",
                    "name": "NANCY S",
                    "email": "nancys@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 28,
                    "studentId": "711524BCS098",
                    "name": "NANDHANA SREE M",
                    "email": "nandhanasreem@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 29,
                    "studentId": "711524BCS099",
                    "name": "NANDHINI R",
                    "email": "nandhinir@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 30,
                    "studentId": "711524BCS102",
                    "name": "NAVEEN S",
                    "email": "naveens@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 31,
                    "studentId": "711524BCS103",
                    "name": "NEHASRI R",
                    "email": "nehasrir@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 32,
                    "studentId": "711523BCS104",
                    "name": "NIDHIESH M",
                    "email": "nidhieshm@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 33,
                    "studentId": "711524BCS109",
                    "name": "NITHIYA SRI R",
                    "email": "nithiyasrir@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 34,
                    "studentId": "711524BCS114",
                    "name": "PIRUTHIV PRASATH S",
                    "email": "piruthivprasaths@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 35,
                    "studentId": "711524BCS116",
                    "name": "POORNIMA K",
                    "email": "poornimak@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 36,
                    "studentId": "711524BCS117",
                    "name": "POOVARASAN S",
                    "email": "poovarasans@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 37,
                    "studentId": "711524BCS119",
                    "name": "PRAGADEESWARI R",
                    "email": "pragadeeswarir@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 38,
                    "studentId": "711524BCS121",
                    "name": "PRAKAS RAJ S",
                    "email": "prakasrajs@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 39,
                    "studentId": "711524BCS123",
                    "name": "PRASHANNA R",
                    "email": "prashannar@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 40,
                    "studentId": "711524BCS125",
                    "name": "PRAVEEN KUMAR R",
                    "email": "praveenkumarr@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 41,
                    "studentId": "711524BCS127",
                    "name": "PRINCY Y",
                    "email": "princyy@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 42,
                    "studentId": "711524BCS128",
                    "name": "PRIYADHARSHINI M",
                    "email": "priyadharshinim@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 43,
                    "studentId": "711524BCS134",
                    "name": "RAGUPATHI M",
                    "email": "ragupathim@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 44,
                    "studentId": "711524BCS139",
                    "name": "RAVINKUMAR K",
                    "email": "ravinkumark@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 45,
                    "studentId": "711524BCS141",
                    "name": "RENITA ESTHER V",
                    "email": "renitaestherv@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 46,
                    "studentId": "711524BCS145",
                    "name": "RUTHRAMURTHI K K",
                    "email": "ruthramurthikk@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 47,
                    "studentId": "711524BCS146",
                    "name": "SABARISH P",
                    "email": "sabarishp@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 48,
                    "studentId": "711524BCS147",
                    "name": "SANDHIYA K",
                    "email": "sandhiyak@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 49,
                    "studentId": "711524BCS151",
                    "name": "SANJAY K",
                    "email": "sanjayk@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 50,
                    "studentId": "711524BCS162",
                    "name": "SIVA RANJAN K",
                    "email": "sivaranjank@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 51,
                    "studentId": "711524BCS162",
                    "name": "SIVA SAKTHI J",
                    "email": "sivasakthij@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 52,
                    "studentId": "711524BCS163",
                    "name": "SOMESHWAR M",
                    "email": "someshwarm@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 53,
                    "studentId": "711524BCS164",
                    "name": "SOUNDAR M",
                    "email": "soundarm@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 54,
                    "studentId": "711524BCS165",
                    "name": "SOWNDARYA R",
                    "email": "sowndaryar@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 55,
                    "studentId": "711524BCS166",
                    "name": "SRIMATHI S",
                    "email": "srimathis@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 56,
                    "studentId": "711524BCS168",
                    "name": "SRIRAM R",
                    "email": "sriramr@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 57,
                    "studentId": "711524BCS169",
                    "name": "SRIRAMGANAPATHY P K",
                    "email": "sriramganapathypk@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 58,
                    "studentId": "711524BCS175",
                    "name": "THAMIZHSELVAN S",
                    "email": "thamizhselvans@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 59,
                    "studentId": "711524BCS182",
                    "name": "VIMAL RAJ R",
                    "email": "vimalrajr@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 60,
                    "studentId": "711524BCS187",
                    "name": "YAZHINI DEVI P",
                    "email": "yazhinidevip@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 61,
                    "studentId": "711524BCS189",
                    "name": "YOGESWARAN S",
                    "email": "yogeswarans@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 62,
                    "studentId": "711524BCS303",
                    "name": "BHUVANESH S",
                    "email": "bhuvaneshs@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 63,
                    "studentId": "711524BCS304",
                    "name": "DAVID EDWARD C",
                    "email": "davidedwardc@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 64,
                    "studentId": "711524BCS306",
                    "name": "GANESHARAJAN S",
                    "email": "ganesharajans@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 65,
                    "studentId": "711524BCS311",
                    "name": "KANAGA SURYA KUMARAN S",
                    "email": "kanagasuryakumarans@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          },
          {
                    "id": 66,
                    "studentId": "711524BCS002",
                    "name": "KARUGUVEL MARI A",
                    "email": "karuguvelmaria@college.edu",
                    "department": "Computer Science",
                    "password": "Kit123",
                    "createdAt": "2024-08-15"
          }
            ];
            const defaultAdmins = [
                {
                    id: 1,
                    email: 'sriramrajini007@gmail.com',
                    username: 'sriramrajini007@gmail.com',
                    password: 'Sriram123',
                    name: 'Admin User',
                    role: 'Administrator',
                    department: 'Computer Science',
                    employeeId: 'ADMIN001',
                    phone: '+91 88765 43210'
                }
            ];
            const defaultLeaves = [
                {
                    leaveId: 1,
                    studentId: 1,
                    fromDate: '2024-12-20',
                    toDate: '2024-12-24',
                    totalDays: 5,
                    reason: 'Family function - sister\'s wedding ceremony',
                    status: 'Approved',
                    appliedDate: '2024-12-15'
                },
                {
                    leaveId: 2,
                    studentId: 1,
                    fromDate: '2025-01-10',
                    toDate: '2025-01-12',
                    totalDays: 3,
                    reason: 'Medical checkup and dental appointment',
                    status: 'Rejected',
                    appliedDate: '2025-01-05'
                },
                {
                    leaveId: 3,
                    studentId: 1,
                    fromDate: '2025-02-14',
                    toDate: '2025-02-14',
                    totalDays: 1,
                    reason: 'Personal emergency',
                    status: 'Pending',
                    appliedDate: '2025-02-10'
                }
            ];
            localStorage.setItem('lms_students', JSON.stringify(defaultStudents));
            localStorage.setItem('lms_admins', JSON.stringify(defaultAdmins));
            localStorage.setItem('lms_leaves', JSON.stringify(defaultLeaves));
            localStorage.setItem('lms_next_student_id', '3');
            localStorage.setItem('lms_next_leave_id', '4');
            localStorage.setItem('lms_initialized', 'true');
        } else {
            this.migrateAdminDefaults();
            this.migrateStudentDefaults();
        }
    },

    getStudents() {
        return JSON.parse(localStorage.getItem('lms_students') || '[]');
    },

    getAdmins() {
        return JSON.parse(localStorage.getItem('lms_admins') || '[]');
    },

    migrateAdminDefaults() {
        const admins = this.getAdmins();
        let updated = false;
        admins.forEach(admin => {
            if (admin.username === 'admin' && admin.password === 'admin123') {
                admin.email = 'sriramrajini007@gmail.com';
                admin.username = 'sriramrajini007@gmail.com';
                admin.password = 'Sriram123';
                updated = true;
            }
        });
        if (updated) {
            this.saveAdmins(admins);
        }
    },

    migrateStudentDefaults() {
        // Ensure register-number-based students exist and all students use Kit123
        const students = this.getStudents();
        let updated = false;

        const requiredStudents = [
        {
                "id": 1,
                "studentId": "711524BCS013",
                "name": "ARUNA P",
                "email": "arunap@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 2,
                "studentId": "711524BCS014",
                "name": "ARUNAGIRI T",
                "email": "arunagirit@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 3,
                "studentId": "711524BCS015",
                "name": "ARUNJANANI K",
                "email": "arunjananik@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 4,
                "studentId": "711524BCS020",
                "name": "BELCIA M",
                "email": "belciam@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 5,
                "studentId": "711524BCS023",
                "name": "BOLLADA HEMA KRISHNA SRI",
                "email": "bolladahemakrishnasri@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 6,
                "studentId": "711524BCS025",
                "name": "DEEPIKA R",
                "email": "deepikar@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 7,
                "studentId": "711524BCS026",
                "name": "DEVADARSHINI P",
                "email": "devadarshinip@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 8,
                "studentId": "711524BCS034",
                "name": "DHANU SRI S",
                "email": "dhanusris@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 9,
                "studentId": "711524BCS040",
                "name": "DINESH A",
                "email": "dinesha@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 10,
                "studentId": "711524BCS044",
                "name": "GANGA S",
                "email": "gangas@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 11,
                "studentId": "711524BCS047",
                "name": "GOKUL S",
                "email": "gokuls@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 12,
                "studentId": "711524BCS049",
                "name": "GURU PRASATH C",
                "email": "guruprasathc@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 13,
                "studentId": "711524BCS053",
                "name": "HARISH K",
                "email": "harishk@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 14,
                "studentId": "711524BCS054",
                "name": "HARRISON L",
                "email": "harrisonl@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 15,
                "studentId": "711524BCS056",
                "name": "HASHINI R",
                "email": "hashinir@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 16,
                "studentId": "711524BCS058",
                "name": "INDRAJIT M",
                "email": "indrajitm@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 17,
                "studentId": "711524BCS069",
                "name": "JERMANUS YASIKA M",
                "email": "jermanusyasikam@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 18,
                "studentId": "711524BCS071",
                "name": "JEYASRI P",
                "email": "jeyasrip@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 19,
                "studentId": "711524BCS072",
                "name": "KARTHIKEYAN B",
                "email": "karthikeyanb@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 20,
                "studentId": "711524BCS076",
                "name": "KAVIYARASU R",
                "email": "kaviyarasur@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 21,
                "studentId": "711524BCS077",
                "name": "KEERTHANA V",
                "email": "keerthanav@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 22,
                "studentId": "711524BCS078",
                "name": "KEERHIVASAN M",
                "email": "keerhivasanm@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 23,
                "studentId": "711524BCS088",
                "name": "MANJUSRI V",
                "email": "manjusriv@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 24,
                "studentId": "711524BCS089",
                "name": "MAYILARASI V",
                "email": "mayilarasiv@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 25,
                "studentId": "711524BCS094",
                "name": "MOHAMMAD FARMAN",
                "email": "mohammadfarman@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 26,
                "studentId": "711524BCS095",
                "name": "MUKESH S",
                "email": "mukeshs@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 27,
                "studentId": "711524BCS097",
                "name": "NANCY S",
                "email": "nancys@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 28,
                "studentId": "711524BCS098",
                "name": "NANDHANA SREE M",
                "email": "nandhanasreem@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 29,
                "studentId": "711524BCS099",
                "name": "NANDHINI R",
                "email": "nandhinir@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 30,
                "studentId": "711524BCS102",
                "name": "NAVEEN S",
                "email": "naveens@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 31,
                "studentId": "711524BCS103",
                "name": "NEHASRI R",
                "email": "nehasrir@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 32,
                "studentId": "711523BCS104",
                "name": "NIDHIESH M",
                "email": "nidhieshm@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 33,
                "studentId": "711524BCS109",
                "name": "NITHIYA SRI R",
                "email": "nithiyasrir@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 34,
                "studentId": "711524BCS114",
                "name": "PIRUTHIV PRASATH S",
                "email": "piruthivprasaths@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 35,
                "studentId": "711524BCS116",
                "name": "POORNIMA K",
                "email": "poornimak@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 36,
                "studentId": "711524BCS117",
                "name": "POOVARASAN S",
                "email": "poovarasans@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 37,
                "studentId": "711524BCS119",
                "name": "PRAGADEESWARI R",
                "email": "pragadeeswarir@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 38,
                "studentId": "711524BCS121",
                "name": "PRAKAS RAJ S",
                "email": "prakasrajs@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 39,
                "studentId": "711524BCS123",
                "name": "PRASHANNA R",
                "email": "prashannar@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 40,
                "studentId": "711524BCS125",
                "name": "PRAVEEN KUMAR R",
                "email": "praveenkumarr@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 41,
                "studentId": "711524BCS127",
                "name": "PRINCY Y",
                "email": "princyy@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 42,
                "studentId": "711524BCS128",
                "name": "PRIYADHARSHINI M",
                "email": "priyadharshinim@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 43,
                "studentId": "711524BCS134",
                "name": "RAGUPATHI M",
                "email": "ragupathim@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 44,
                "studentId": "711524BCS139",
                "name": "RAVINKUMAR K",
                "email": "ravinkumark@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 45,
                "studentId": "711524BCS141",
                "name": "RENITA ESTHER V",
                "email": "renitaestherv@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 46,
                "studentId": "711524BCS145",
                "name": "RUTHRAMURTHI K K",
                "email": "ruthramurthikk@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 47,
                "studentId": "711524BCS146",
                "name": "SABARISH P",
                "email": "sabarishp@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 48,
                "studentId": "711524BCS147",
                "name": "SANDHIYA K",
                "email": "sandhiyak@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 49,
                "studentId": "711524BCS151",
                "name": "SANJAY K",
                "email": "sanjayk@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 50,
                "studentId": "711524BCS162",
                "name": "SIVA RANJAN K",
                "email": "sivaranjank@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 51,
                "studentId": "711524BCS162",
                "name": "SIVA SAKTHI J",
                "email": "sivasakthij@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 52,
                "studentId": "711524BCS163",
                "name": "SOMESHWAR M",
                "email": "someshwarm@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 53,
                "studentId": "711524BCS164",
                "name": "SOUNDAR M",
                "email": "soundarm@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 54,
                "studentId": "711524BCS165",
                "name": "SOWNDARYA R",
                "email": "sowndaryar@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 55,
                "studentId": "711524BCS166",
                "name": "SRIMATHI S",
                "email": "srimathis@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 56,
                "studentId": "711524BCS168",
                "name": "SRIRAM R",
                "email": "sriramr@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 57,
                "studentId": "711524BCS169",
                "name": "SRIRAMGANAPATHY P K",
                "email": "sriramganapathypk@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 58,
                "studentId": "711524BCS175",
                "name": "THAMIZHSELVAN S",
                "email": "thamizhselvans@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 59,
                "studentId": "711524BCS182",
                "name": "VIMAL RAJ R",
                "email": "vimalrajr@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 60,
                "studentId": "711524BCS187",
                "name": "YAZHINI DEVI P",
                "email": "yazhinidevip@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 61,
                "studentId": "711524BCS189",
                "name": "YOGESWARAN S",
                "email": "yogeswarans@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 62,
                "studentId": "711524BCS303",
                "name": "BHUVANESH S",
                "email": "bhuvaneshs@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 63,
                "studentId": "711524BCS304",
                "name": "DAVID EDWARD C",
                "email": "davidedwardc@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 64,
                "studentId": "711524BCS306",
                "name": "GANESHARAJAN S",
                "email": "ganesharajans@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 65,
                "studentId": "711524BCS311",
                "name": "KANAGA SURYA KUMARAN S",
                "email": "kanagasuryakumarans@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        },
        {
                "id": 66,
                "studentId": "711524BCS002",
                "name": "KARUGUVEL MARI A",
                "email": "karuguvelmaria@college.edu",
                "department": "Computer Science",
                "password": "Kit123",
                "createdAt": "2024-08-15"
        }
        ];

        requiredStudents.forEach(req => {
            const exists = students.find(s => s.studentId === req.studentId);
            if (!exists) {
                students.push(req);
                updated = true;
            }
        });

        // Update all students to use fixed password Kit123
        students.forEach(s => {
            if (s.password !== 'Kit123') {
                s.password = 'Kit123';
                updated = true;
            }
        });

        if (updated) {
            this.saveStudents(students);
            // Update next_student_id if needed
            const maxId = Math.max(...students.map(s => s.id || 0));
            const currentNext = parseInt(localStorage.getItem('lms_next_student_id') || '1');
            if (maxId >= currentNext) {
                localStorage.setItem('lms_next_student_id', String(maxId + 1));
            }
        }
    },

    getLeaves() {
        return JSON.parse(localStorage.getItem('lms_leaves') || '[]');
    },

    saveStudents(students) {
        localStorage.setItem('lms_students', JSON.stringify(students));
    },

    saveAdmins(admins) {
        localStorage.setItem('lms_admins', JSON.stringify(admins));
    },

    saveLeaves(leaves) {
        localStorage.setItem('lms_leaves', JSON.stringify(leaves));
    },

    addStudent(student) {
        const students = this.getStudents();
        const nextId = parseInt(localStorage.getItem('lms_next_student_id') || '1');
        student.id = nextId;
        student.createdAt = new Date().toISOString().split('T')[0];
        students.push(student);
        this.saveStudents(students);
        localStorage.setItem('lms_next_student_id', String(nextId + 1));
        return student;
    },

    addLeave(leave) {
        const leaves = this.getLeaves();
        const nextId = parseInt(localStorage.getItem('lms_next_leave_id') || '1');
        leave.leaveId = nextId;
        leave.appliedDate = new Date().toISOString().split('T')[0];
        leave.status = 'Pending';
        leaves.push(leave);
        this.saveLeaves(leaves);
        localStorage.setItem('lms_next_leave_id', String(nextId + 1));
        return leave;
    },

    updateLeaveStatus(leaveId, status) {
        const leaves = this.getLeaves();
        const leave = leaves.find(l => l.leaveId === leaveId);
        if (leave) {
            leave.status = status;
            this.saveLeaves(leaves);
        }
    },

    getStudentById(id) {
        return this.getStudents().find(s => s.id === id);
    },

    getStudentLeaves(studentId) {
        return this.getLeaves().filter(l => l.studentId === studentId);
    },

    authenticateStudent(email, password) {
        return this.getStudents().find(s => s.email === email && s.password === password);
    },

    authenticateStudentByRegNo(regNo) {
        // Fixed password for all students is Kit123
        return this.getStudents().find(s => s.studentId === regNo);
    },

    authenticateAdmin(email, password) {
        return this.getAdmins().find(a =>
            (a.email === email || a.username === email) && a.password === password
        );
    },

    emailExists(email) {
        return this.getStudents().some(s => s.email === email);
    }
};

// ===== SESSION =====
let currentUser = null;
let currentRole = null; // 'student' or 'admin'
let currentAdminPortal = null; // 'mentor', 'hod', or 'principal'

// Portal Configuration mapping for stages
const PORTAL_CONFIG = {
    mentor: {
        pendingStatus: 'Pending',
        approveStatus: 'Mentor Approved',
        rejectStatus: 'Rejected',
        portalName: 'Mentor Portal'
    },
    hod: {
        pendingStatus: 'Mentor Approved',
        approveStatus: 'HOD Approved',
        rejectStatus: 'Rejected',
        portalName: 'HOD Portal'
    },
    principal: {
        pendingStatus: 'HOD Approved',
        approveStatus: 'Approved',
        rejectStatus: 'Rejected',
        portalName: 'Principal Portal'
    }
};

// ===== VIEW MANAGEMENT =====
function showView(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const view = document.getElementById(viewId);
    if (view) {
        view.classList.add('active');
    }

    // Clear forms when navigating away
    document.querySelectorAll('.form-error, .form-success').forEach(el => el.classList.add('hidden'));
}

function showStudentPage(pageId, navEl) {
    if (navEl) {
        navEl.closest('.sidebar-nav').querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        navEl.classList.add('active');
    }
    document.querySelectorAll('#view-student .page').forEach(p => p.classList.remove('active'));
    const page = document.getElementById('page-' + pageId);
    if (page) page.classList.add('active');

    // Refresh data on page show
    if (pageId === 'student-dashboard') refreshStudentDashboard();
    if (pageId === 'leave-history') refreshLeaveHistory();
    if (pageId === 'student-profile') refreshStudentProfile();
    if (pageId === 'calendar-view') generateCalendar();
    if (pageId === 'notifications') { markAllNotificationsAsRead(); refreshNotifications(); }
    if (pageId === 'reports') refreshReportsPage();

    // Close sidebar on mobile
    closeSidebarOnMobile('student-sidebar');
    return false;
}

function showAdminPage(pageId, navEl) {
    if (navEl) {
        navEl.closest('.sidebar-nav').querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        navEl.classList.add('active');
    }
    document.querySelectorAll('#view-admin .page').forEach(p => p.classList.remove('active'));
    const page = document.getElementById('page-' + pageId);
    if (page) page.classList.add('active');

    if (pageId === 'admin-dashboard') refreshAdminDashboard();
    if (pageId === 'manage-leaves') refreshManageLeaves();
    if (pageId === 'activity-logs') refreshActivityLogs();
    if (pageId === 'analytics') refreshAnalytics();

    closeSidebarOnMobile('admin-sidebar');
    return false;
}

function toggleSidebar(sidebarId) {
    const sidebar = document.getElementById(sidebarId);
    if (sidebar) {
        if (window.innerWidth <= 768) {
            sidebar.classList.toggle('active');
        } else {
            sidebar.classList.toggle('collapsed');
        }
    }
}

function closeSidebarOnMobile(sidebarId) {
    if (window.innerWidth <= 768) {
        const sidebar = document.getElementById(sidebarId);
        if (sidebar) {
            sidebar.classList.remove('active');
            sidebar.classList.remove('open');
        }
    }
}

// ===== AUTH HANDLERS =====
function handleStudentLogin(e) {
    e.preventDefault();
    const regNo = document.getElementById('login-regno').value.trim();
    const password = document.getElementById('login-password').value;
    const errorEl = document.getElementById('login-error');

    // Fixed password for all students is Kit123
    const FIXED_PASSWORD = 'Kit123';
    if (password !== FIXED_PASSWORD) {
        errorEl.textContent = 'Invalid register number or password. Please try again.';
        errorEl.classList.remove('hidden');
        return;
    }

    const student = DB.authenticateStudentByRegNo(regNo);
    if (student) {
        currentUser = student;
        currentRole = 'student';
        errorEl.classList.add('hidden');
        setupStudentView();
        showView('view-student');
        showToast('Welcome back, ' + student.name + '!', 'success');
    } else {
        errorEl.textContent = 'Invalid register number or password. Please try again.';
        errorEl.classList.remove('hidden');
    }
}

function handleStudentRegister(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const department = document.getElementById('reg-department').value;
    const studentId = document.getElementById('reg-student-id').value.trim();
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm').value;
    const errorEl = document.getElementById('register-error');

    if (password !== confirm) {
        errorEl.textContent = 'Passwords do not match.';
        errorEl.classList.remove('hidden');
        return;
    }

    if (DB.emailExists(email)) {
        errorEl.textContent = 'An account with this email already exists.';
        errorEl.classList.remove('hidden');
        return;
    }

    const student = DB.addStudent({ name, email, department, studentId, password });
    errorEl.classList.add('hidden');
    currentUser = student;
    currentRole = 'student';
    setupStudentView();
    showView('view-student');
    showToast('Account created successfully! Welcome, ' + name + '!', 'success');
    document.getElementById('register-form').reset();
}

const ADMIN_OTP_API = 'http://localhost:3000/api/admin';
let pendingAdminEmail = null;
let pendingAdminPassword = null;

function handleAdminLogin(e) {
    e.preventDefault();
    const email = document.getElementById('admin-email').value.trim();
    const password = document.getElementById('admin-password').value;
    const errorEl = document.getElementById('admin-login-error');

    const admin = DB.authenticateAdmin(email, password);
    if (!admin) {
        errorEl.textContent = 'Invalid credentials';
        errorEl.classList.remove('hidden');
        return;
    }

    pendingAdminEmail = email;
    pendingAdminPassword = password;
    errorEl.classList.add('hidden');
    requestAdminOtp(email, password)
        .then(() => {
            document.getElementById('otp-email-display').textContent = 'admin email';
            document.getElementById('admin-otp-form').reset();
            showView('view-admin-otp');
            showToast('Verification code sent. Check your email.', 'success');
        })
        .catch(err => {
            errorEl.textContent = err || 'Unable to send verification code. Please try again.';
            errorEl.classList.remove('hidden');
        });
}

function requestAdminOtp(email, password) {
    return fetch(`${ADMIN_OTP_API}/request-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    })
    .then(async response => {
        const result = await response.json();
        if (!response.ok) {
            throw result.error || 'Invalid credentials';
        }
        return result;
    });
}

function handleAdminOtpSubmit(e) {
    e.preventDefault();
    const otp = document.getElementById('admin-otp').value.trim();
    const errorEl = document.getElementById('admin-otp-error');

    if (!pendingAdminEmail) {
        errorEl.textContent = 'Admin login session not found. Please sign in again.';
        errorEl.classList.remove('hidden');
        return;
    }

    verifyAdminOtp(pendingAdminEmail, otp)
        .then(() => {
            const admin = DB.getAdmins().find(a => a.email === pendingAdminEmail || a.username === pendingAdminEmail);
            currentUser = admin;
            currentRole = 'admin';
            pendingAdminEmail = null;
            errorEl.classList.add('hidden');
            document.getElementById('admin-login-form').reset();
            showView('view-admin-portal');
            showToast('Admin authentication complete.', 'success');
        })
        .catch(err => {
            errorEl.textContent = err || 'Invalid verification code';
            errorEl.classList.remove('hidden');
        });
}

function verifyAdminOtp(email, otp) {
    return fetch(`${ADMIN_OTP_API}/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp })
    })
    .then(async response => {
        const result = await response.json();
        if (!response.ok) {
            throw result.error || 'Invalid verification code';
        }
        return result;
    });
}

function resendAdminOtp() {
    const errorEl = document.getElementById('admin-otp-error');
    if (!pendingAdminEmail || !pendingAdminPassword) {
        errorEl.textContent = 'No active verification session. Please sign in again.';
        errorEl.classList.remove('hidden');
        return;
    }

    requestAdminOtp(pendingAdminEmail, pendingAdminPassword)
        .then(() => {
            errorEl.classList.add('hidden');
            showToast('Verification code resent.', 'success');
        })
        .catch(err => {
            errorEl.textContent = err || 'Unable to resend code.';
            errorEl.classList.remove('hidden');
        });
}

function handleLogout() {
    currentUser = null;
    currentRole = null;
    currentAdminPortal = null;
    pendingAdminEmail = null;
    pendingAdminPassword = null;
    showView('view-landing');
    // Reset forms
    document.querySelectorAll('form').forEach(f => f.reset());
    document.querySelectorAll('.form-error, .form-success').forEach(el => el.classList.add('hidden'));
    showToast('You have been logged out.', 'success');
}

function enterAdminPortal(portal) {
    currentAdminPortal = portal;
    
    let roleName = '';
    let initials = 'A';
    
    if (portal === 'mentor') {
        roleName = 'Mentor';
        initials = 'M';
    } else if (portal === 'hod') {
        roleName = 'Department Head (HOD)';
        initials = 'H';
    } else if (portal === 'principal') {
        roleName = 'Principal';
        initials = 'P';
    }
    
    // Update sidebar & header headers
    const adminHeaderRole = document.getElementById('admin-header-role');
    const adminHeaderName = document.getElementById('admin-header-name');
    const adminHeaderAvatar = document.getElementById('admin-header-avatar');
    
    if (adminHeaderRole) adminHeaderRole.textContent = roleName;
    if (adminHeaderName) adminHeaderName.textContent = currentUser.name || 'Admin User';
    if (adminHeaderAvatar) adminHeaderAvatar.textContent = initials;
    
    // Update profile widget
    const dashProfileAvatar = document.getElementById('dash-profile-avatar');
    const dashProfileName = document.getElementById('dash-profile-name');
    const dashProfileRole = document.getElementById('dash-profile-role');
    
    if (dashProfileAvatar) dashProfileAvatar.textContent = initials;
    if (dashProfileName) dashProfileName.textContent = currentUser.name || 'Admin User';
    if (dashProfileRole) dashProfileRole.textContent = roleName;
    
    // Update page subheadings
    const manageSubtitle = document.querySelector('#page-manage-leaves .page-subtitle');
    if (manageSubtitle) {
        if (portal === 'mentor') {
            manageSubtitle.textContent = 'Review and manage student leave requests';
        } else if (portal === 'hod') {
            manageSubtitle.textContent = 'Review mentor-approved leave requests';
        } else if (portal === 'principal') {
            manageSubtitle.textContent = 'Final approval and institutional leave management';
        }
    }
    
    // Show dashboard view
    showView('view-admin');
    refreshAdminDashboard();
    
    // Force active state on sidebar item for Dashboard
    const sidebarNav = document.querySelector('.sidebar-admin .sidebar-nav');
    if (sidebarNav) {
        sidebarNav.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        const dashItem = sidebarNav.querySelector('[data-page="admin-dashboard"]');
        if (dashItem) dashItem.classList.add('active');
    }
    
    // Render dashboard views
    const pageActive = document.querySelector('#view-admin .page.active');
    if (pageActive) pageActive.classList.remove('active');
    const dashPage = document.getElementById('page-admin-dashboard');
    if (dashPage) dashPage.classList.add('active');
    
    showToast('Entered ' + roleName + ' Portal.', 'success');
}

function exitAdminPortal() {
    currentAdminPortal = null;
    showView('view-admin-portal');
    showToast('Returned to Admin Portal selection.', 'info');
}

// ===== STUDENT FUNCTIONS =====
function setupStudentView() {
    if (!currentUser) return;
    const initial = currentUser.name.charAt(0).toUpperCase();
    document.getElementById('student-avatar').textContent = initial;
    document.getElementById('student-name').textContent = currentUser.name;
    document.getElementById('dash-student-name').textContent = currentUser.name.split(' ')[0];

    // Set min date for leave application
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('leave-from').setAttribute('min', today);
    document.getElementById('leave-to').setAttribute('min', today);

    // Initialize new features
    generateCalendar();
    loadNotifications();
    refreshReportsPage();
    
    // Add some initial notifications
    if (notifications.length === 0) {
        addNotification('Welcome!', 'Welcome to Leave Management System', 'system');
        addNotification('Tip', 'Use the Calendar view to visualize your leaves', 'system');
    }
    
    refreshStudentDashboard();
}

function refreshStudentDashboard() {
    if (!currentUser) return;
    const leaves = DB.getStudentLeaves(currentUser.id);

    const total = leaves.length;
    const pending = leaves.filter(l => ['Pending', 'Mentor Approved', 'HOD Approved'].includes(l.status)).length;
    const approved = leaves.filter(l => l.status === 'Approved').length;
    const rejected = leaves.filter(l => l.status === 'Rejected').length;

    animateNumber('stat-total', total);
    animateNumber('stat-pending', pending);
    animateNumber('stat-approved', approved);
    animateNumber('stat-rejected', rejected);

    // Recent leaves (last 5)
    const recent = [...leaves].sort((a, b) => b.leaveId - a.leaveId).slice(0, 5);
    const tbody = document.getElementById('recent-leaves-body');
    const emptyState = document.getElementById('no-recent-leaves');

    if (recent.length === 0) {
        tbody.innerHTML = '';
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        tbody.innerHTML = recent.map(l => `
            <tr>
                <td>${formatDate(l.fromDate)}</td>
                <td>${formatDate(l.toDate)}</td>
                <td>${l.totalDays}</td>
                <td>${truncateText(l.reason, 40)}</td>
                <td>${statusBadge(l.status)}</td>
                <td>${formatDate(l.appliedDate)}</td>
            </tr>
        `).join('');
    }
}

function refreshLeaveHistory() {
    if (!currentUser) return;
    const leaves = DB.getStudentLeaves(currentUser.id);
    const sorted = [...leaves].sort((a, b) => b.leaveId - a.leaveId);
    const tbody = document.getElementById('history-leaves-body');
    const emptyState = document.getElementById('no-history-leaves');

    if (sorted.length === 0) {
        tbody.innerHTML = '';
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        tbody.innerHTML = sorted.map((l, i) => `
            <tr>
                <td>${sorted.length - i}</td>
                <td>${formatDate(l.fromDate)}</td>
                <td>${formatDate(l.toDate)}</td>
                <td>${l.totalDays}</td>
                <td>${truncateText(l.reason, 35)}</td>
                <td>${statusBadge(l.status)}</td>
                <td>${formatDate(l.appliedDate)}</td>
                <td>
                    ${['Pending', 'Mentor Approved', 'HOD Approved'].includes(l.status) ? `<button class="btn-action btn-cancel" onclick="cancelLeave(${l.leaveId})">Cancel</button>` : '—'}
                </td>
            </tr>
        `).join('');
    }
}

function refreshStudentProfile() {
    if (!currentUser) return;
    const initial = currentUser.name.charAt(0).toUpperCase();
    document.getElementById('profile-avatar-lg').textContent = initial;
    document.getElementById('profile-name').textContent = currentUser.name;
    document.getElementById('profile-email').textContent = currentUser.email;
    document.getElementById('profile-student-id').textContent = currentUser.studentId || 'N/A';
    document.getElementById('profile-department').textContent = currentUser.department || 'N/A';
    document.getElementById('profile-joined').textContent = formatDate(currentUser.createdAt);

    const leaves = DB.getStudentLeaves(currentUser.id);
    const total = Math.max(leaves.length, 1);
    const approved = leaves.filter(l => l.status === 'Approved').length;
    const pending = leaves.filter(l => ['Pending', 'Mentor Approved', 'HOD Approved'].includes(l.status)).length;
    const rejected = leaves.filter(l => l.status === 'Rejected').length;
    const cancelled = leaves.filter(l => l.status === 'Cancelled').length;

    document.getElementById('profile-approved').textContent = approved;
    document.getElementById('profile-pending').textContent = pending;
    document.getElementById('profile-rejected').textContent = rejected;
    document.getElementById('profile-cancelled').textContent = cancelled;

    setTimeout(() => {
        document.getElementById('bar-approved').style.width = ((approved / total) * 100) + '%';
        document.getElementById('bar-pending').style.width = ((pending / total) * 100) + '%';
        document.getElementById('bar-rejected').style.width = ((rejected / total) * 100) + '%';
        document.getElementById('bar-cancelled').style.width = ((cancelled / total) * 100) + '%';
    }, 100);
}

function handleApplyLeave(e) {
    e.preventDefault();
    const fromDate = document.getElementById('leave-from').value;
    const toDate = document.getElementById('leave-to').value;
    const reason = document.getElementById('leave-reason').value.trim();
    const errorEl = document.getElementById('apply-leave-error');
    const successEl = document.getElementById('apply-leave-success');

    if (new Date(toDate) < new Date(fromDate)) {
        errorEl.textContent = '"To Date" must be on or after "From Date".';
        errorEl.classList.remove('hidden');
        successEl.classList.add('hidden');
        return;
    }

    const diffTime = Math.abs(new Date(toDate) - new Date(fromDate));
    const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    DB.addLeave({
        studentId: currentUser.id,
        fromDate,
        toDate,
        totalDays,
        reason
    });

    // Log activity
    logActivity('created', currentUser.name, `New leave request from ${formatDate(fromDate)} to ${formatDate(toDate)}`);
    
    // Add notification
    addNotification('Leave Applied', `You applied for ${totalDays} day(s) leave from ${formatDate(fromDate)}`, 'system');

    errorEl.classList.add('hidden');
    successEl.textContent = 'Leave request submitted successfully! (' + totalDays + ' day' + (totalDays > 1 ? 's' : '') + ')';
    successEl.classList.remove('hidden');
    document.getElementById('apply-leave-form').reset();
    showToast('Leave request submitted!', 'success');
}

function cancelLeave(leaveId) {
    DB.updateLeaveStatus(leaveId, 'Cancelled');
    refreshLeaveHistory();
    refreshStudentDashboard();
    showToast('Leave request cancelled.', 'success');
}

// ===== ADMIN FUNCTIONS =====
function refreshAdminDashboard() {
    if (!currentUser) return;
    
    // 1. Setup Admin profile headers and fields
    let initials = 'A';
    let roleName = 'Administrator';
    if (currentAdminPortal === 'mentor') {
        roleName = 'Mentor'; initials = 'M';
    } else if (currentAdminPortal === 'hod') {
        roleName = 'Department Head (HOD)'; initials = 'H';
    } else if (currentAdminPortal === 'principal') {
        roleName = 'Principal'; initials = 'P';
    }
    
    const adminName = currentUser.name || 'Admin User';
    
    // Top headers
    const adminHeaderAvatar = document.getElementById('admin-header-avatar');
    const adminHeaderName = document.getElementById('admin-header-name');
    const adminHeaderRole = document.getElementById('admin-header-role');
    if (adminHeaderAvatar) adminHeaderAvatar.textContent = initials;
    if (adminHeaderName) adminHeaderName.textContent = adminName;
    if (adminHeaderRole) adminHeaderRole.textContent = roleName;
    
    // Profile widget
    const dashProfileAvatar = document.getElementById('dash-profile-avatar');
    const dashProfileName = document.getElementById('dash-profile-name');
    const dashProfileRole = document.getElementById('dash-profile-role');
    const dashProfileDept = document.getElementById('dash-profile-dept');
    const dashProfileEmpid = document.getElementById('dash-profile-empid');
    const dashProfileEmail = document.getElementById('dash-profile-email');
    const dashProfilePhone = document.getElementById('dash-profile-phone');
    
    if (dashProfileAvatar) dashProfileAvatar.textContent = initials;
    if (dashProfileName) dashProfileName.textContent = adminName;
    if (dashProfileRole) dashProfileRole.textContent = roleName;
    if (dashProfileDept) dashProfileDept.textContent = currentUser.department || 'Computer Science';
    if (dashProfileEmpid) dashProfileEmpid.textContent = currentUser.employeeId || 'ADMIN001';
    if (dashProfileEmail) dashProfileEmail.textContent = currentUser.email || 'admin@lms.com';
    if (dashProfilePhone) dashProfilePhone.textContent = currentUser.phone || '+91 88765 43210';
    
    // 2. Fetch data
    const leaves = DB.getLeaves();
    
    let pending = 0;
    let approved = 0;
    let rejected = leaves.filter(l => l.status === 'Rejected').length;
    
    if (currentAdminPortal === 'mentor') {
        pending = leaves.filter(l => l.status === 'Pending').length;
        approved = leaves.filter(l => ['Mentor Approved', 'HOD Approved', 'Approved'].includes(l.status)).length;
    } else if (currentAdminPortal === 'hod') {
        pending = leaves.filter(l => l.status === 'Mentor Approved').length;
        approved = leaves.filter(l => ['HOD Approved', 'Approved'].includes(l.status)).length;
    } else if (currentAdminPortal === 'principal') {
        pending = leaves.filter(l => l.status === 'HOD Approved').length;
        approved = leaves.filter(l => l.status === 'Approved').length;
    } else {
        pending = leaves.filter(l => l.status === 'Pending').length;
        approved = leaves.filter(l => l.status === 'Approved').length;
    }
    
    const total = pending + approved + rejected;
    
    // Animate mini statistics numbers
    animateNumber('stat-total-leaves', total);
    animateNumber('stat-approved-leaves', approved);
    animateNumber('stat-pending-leaves', pending);
    animateNumber('stat-rejected-leaves', rejected);
    
    // 3. Render Widgets & Chart
    setTimeout(() => {
        renderLeavesChart();
    }, 50);
    renderDashboardActivityLogs();
    renderDashboardNotifications();
    generateDashboardCalendar();
    applyDashboardFilters();
}

// ===== WIDGET SUPPORT IMPLEMENTATIONS =====
let monthlyLeavesChart = null;
function renderLeavesChart() {
    const canvas = document.getElementById('monthlyLeavesCanvas');
    if (!canvas) return;
    
    const leaves = DB.getLeaves();
    const yearSelect = document.getElementById('chart-year-filter');
    const year = yearSelect ? parseInt(yearSelect.value) : new Date().getFullYear();
    
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyTotal = Array(12).fill(0);
    const monthlyApproved = Array(12).fill(0);
    const monthlyPending = Array(12).fill(0);
    
    const isApproved = (status) => {
        if (currentAdminPortal === 'mentor') return ['Mentor Approved', 'HOD Approved', 'Approved'].includes(status);
        if (currentAdminPortal === 'hod') return ['HOD Approved', 'Approved'].includes(status);
        return status === 'Approved';
    };
    const isPending = (status) => {
        if (currentAdminPortal === 'mentor') return status === 'Pending';
        if (currentAdminPortal === 'hod') return status === 'Mentor Approved';
        return status === 'HOD Approved';
    };
    
    leaves.forEach(l => {
        const dateVal = l.fromDate || l.appliedDate;
        if (dateVal) {
            const d = new Date(dateVal);
            if (d.getFullYear() === year) {
                const m = d.getMonth();
                monthlyTotal[m]++;
                if (isApproved(l.status)) monthlyApproved[m]++;
                else if (isPending(l.status)) monthlyPending[m]++;
            }
        }
    });
    
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const textColor = isDark ? '#a0aec0' : '#4a5568';
    const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
    
    if (monthlyLeavesChart) {
        monthlyLeavesChart.destroy();
    }
    
    const ctx = canvas.getContext('2d');
    monthlyLeavesChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: months,
            datasets: [
                {
                    label: 'Total Requests',
                    data: monthlyTotal,
                    borderColor: '#818cf8',
                    backgroundColor: 'rgba(129, 140, 248, 0.05)',
                    borderWidth: 2.5,
                    tension: 0.35,
                    fill: true
                },
                {
                    label: 'Approved',
                    data: monthlyApproved,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.05)',
                    borderWidth: 2.5,
                    tension: 0.35,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: textColor,
                        boxWidth: 10,
                        font: { size: 11, family: 'Inter', weight: '500' }
                    }
                }
            },
            scales: {
                x: {
                    grid: { color: gridColor },
                    ticks: { color: textColor, font: { size: 10 } }
                },
                y: {
                    grid: { color: gridColor },
                    ticks: { color: textColor, font: { size: 10 }, stepSize: 1 },
                    min: 0
                }
            }
        }
    });
}

function renderDashboardActivityLogs() {
    const list = document.getElementById('dashboard-activity-logs');
    if (!list) return;
    
    const logs = [...activityLogs].slice(0, 4);
    
    if (logs.length === 0) {
        list.innerHTML = `<div class="empty-state-mini" style="font-size:0.75rem; color:var(--text-muted); text-align:center; padding:12px;">No activity logs found</div>`;
    } else {
        list.innerHTML = logs.map(log => {
            let icon = '📝';
            if (log.action === 'approved') icon = '🟢';
            else if (log.action === 'rejected') icon = '🔴';
            else if (log.action === 'created') icon = '✍️';
            
            return `
                <div class="log-item-mini ${log.action}">
                    <span class="log-icon-mini">${icon}</span>
                    <div class="log-info-mini">
                        <span class="log-text-mini"><strong>${log.studentName}</strong>: ${log.details}</span>
                        <span class="log-time-mini">${formatTimeAgo(log.timestamp)}</span>
                    </div>
                </div>
            `;
        }).join('');
    }
}

function renderDashboardNotifications() {
    const list = document.getElementById('dashboard-notifications-list');
    const badge = document.getElementById('admin-header-notif-badge');
    if (!list) return;
    
    const recent = [...notifications].slice(0, 5);
    
    const unreadCount = notifications.filter(n => !n.read).length;
    if (badge) {
        badge.textContent = unreadCount;
        badge.style.display = unreadCount > 0 ? 'flex' : 'none';
    }
    
    if (recent.length === 0) {
        list.innerHTML = `<div class="empty-state-mini" style="font-size:0.75rem; color:var(--text-muted); text-align:center; padding:12px;">No notification alerts</div>`;
    } else {
        list.innerHTML = recent.map(n => {
            let dotColor = 'blue';
            if (n.type === 'approval') dotColor = 'green';
            else if (n.type === 'rejection') dotColor = 'red';
            else if (n.type === 'system') dotColor = 'yellow';
            
            return `
                <div class="notif-item-mini" onclick="markNotifAsRead('${n.id}')" style="cursor:pointer;">
                    <span class="notif-indicator ${dotColor}"></span>
                    <div class="notif-body-mini">
                        <span class="notif-title-mini">${n.title}</span>
                        <span class="notif-desc-mini">${n.message}</span>
                        <span class="notif-time-mini">${formatTimeAgo(n.timestamp)}</span>
                    </div>
                </div>
            `;
        }).join('');
    }
}

function markNotifAsRead(id) {
    const notif = notifications.find(n => n.id === id);
    if (notif) {
        notif.read = true;
        localStorage.setItem('lms_notifications', JSON.stringify(notifications));
        renderDashboardNotifications();
        updateNotificationBadge();
        const studentBadge = document.getElementById('student-header-notif-badge');
        if (studentBadge) {
            const count = notifications.filter(n => !n.read).length;
            studentBadge.textContent = count;
            studentBadge.style.display = count > 0 ? 'flex' : 'none';
        }
    }
}

let dashCalendarMonth = new Date().getMonth();
let dashCalendarYear = new Date().getFullYear();

function generateDashboardCalendar() {
    const grid = document.getElementById('dash-calendar-grid');
    const title = document.getElementById('dash-calendar-month');
    if (!grid) return;
    
    const leaves = DB.getLeaves();
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                        'July', 'August', 'September', 'October', 'November', 'December'];
    
    title.textContent = monthNames[dashCalendarMonth] + ' ' + dashCalendarYear;
    
    const firstDay = new Date(dashCalendarYear, dashCalendarMonth, 1).getDay();
    const daysInMonth = new Date(dashCalendarYear, dashCalendarMonth + 1, 0).getDate();
    
    let html = '';
    const dayNames = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    dayNames.forEach(day => {
        html += `<div class="calendar-day-header-mini">${day}</div>`;
    });
    
    for (let i = 0; i < firstDay; i++) {
        html += '<div class="calendar-cell-mini other-month"></div>';
    }
    
    const today = new Date();
    
    const isApproved = (status) => {
        if (currentAdminPortal === 'mentor') return ['Mentor Approved', 'HOD Approved', 'Approved'].includes(status);
        if (currentAdminPortal === 'hod') return ['HOD Approved', 'Approved'].includes(status);
        return status === 'Approved';
    };
    const isPending = (status) => {
        if (currentAdminPortal === 'mentor') return status === 'Pending';
        if (currentAdminPortal === 'hod') return status === 'Mentor Approved';
        return status === 'HOD Approved';
    };
    
    for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = dashCalendarYear + '-' + String(dashCalendarMonth + 1).padStart(2, '0') + '-' + String(day).padStart(2, '0');
        const activeLeaves = leaves.filter(l => {
            const fromDate = new Date(l.fromDate);
            const toDate = new Date(l.toDate);
            const checkDate = new Date(dateStr);
            return checkDate >= fromDate && checkDate <= toDate;
        });
        
        const isToday = today.getDate() === day && today.getMonth() === dashCalendarMonth && today.getFullYear() === dashCalendarYear;
        const cellClass = isToday ? 'calendar-cell-mini today' : 'calendar-cell-mini';
        
        let dots = '';
        if (activeLeaves.length > 0) {
            const hasPending = activeLeaves.some(l => isPending(l.status));
            const hasApproved = activeLeaves.some(l => isApproved(l.status));
            const hasRejected = activeLeaves.some(l => l.status === 'Rejected');
            
            let status = 'approved';
            if (hasPending) status = 'pending';
            else if (hasRejected && !hasApproved) status = 'rejected';
            
            dots = `<span class="calendar-dot-mini ${status}"></span>`;
        }
        
        html += `<div class="${cellClass}" title="${activeLeaves.length} active leaves">${day}${dots}</div>`;
    }
    
    grid.innerHTML = html;
}

function prevDashCalendar() {
    dashCalendarMonth--;
    if (dashCalendarMonth < 0) {
        dashCalendarMonth = 11;
        dashCalendarYear--;
    }
    generateDashboardCalendar();
}

function nextDashCalendar() {
    dashCalendarMonth++;
    if (dashCalendarMonth > 11) {
        dashCalendarMonth = 0;
        dashCalendarYear++;
    }
    generateDashboardCalendar();
}

let dashboardSearchFilters = {
    name: '',
    status: '',
    dateFrom: '',
    dateTo: ''
};

function applyDashboardFilters() {
    const nameInput = document.getElementById('filter-search-name');
    const statusSelect = document.getElementById('filter-status-select');
    const dateFromInput = document.getElementById('filter-date-from');
    const dateToInput = document.getElementById('filter-date-to');
    
    dashboardSearchFilters.name = nameInput ? nameInput.value.toLowerCase().trim() : '';
    dashboardSearchFilters.status = statusSelect ? statusSelect.value : '';
    dashboardSearchFilters.dateFrom = dateFromInput ? dateFromInput.value : '';
    dashboardSearchFilters.dateTo = dateToInput ? dateToInput.value : '';
    
    renderDashboardRecentLeaves();
}

function resetDashboardFilters() {
    const nameInput = document.getElementById('filter-search-name');
    const statusSelect = document.getElementById('filter-status-select');
    const dateFromInput = document.getElementById('filter-date-from');
    const dateToInput = document.getElementById('filter-date-to');
    
    if (nameInput) nameInput.value = '';
    if (statusSelect) statusSelect.value = '';
    if (dateFromInput) dateFromInput.value = '';
    if (dateToInput) dateToInput.value = '';
    
    dashboardSearchFilters = { name: '', status: '', dateFrom: '', dateTo: '' };
    renderDashboardRecentLeaves();
}

function getLeaveType(reason) {
    const r = (reason || '').toLowerCase();
    if (r.includes('sick') || r.includes('medical') || r.includes('fever') || r.includes('doctor') || r.includes('ill') || r.includes('hospital')) {
        return 'Sick Leave';
    }
    if (r.includes('exam') || r.includes('study') || r.includes('college') || r.includes('project') || r.includes('academic')) {
        return 'Academic Leave';
    }
    if (r.includes('marriage') || r.includes('wedding') || r.includes('family') || r.includes('function') || r.includes('home')) {
        return 'Casual Leave';
    }
    return 'Casual Leave';
}

function formatDateShort(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function renderDashboardRecentLeaves() {
    const tbody = document.getElementById('dash-recent-leaves-body');
    const emptyState = document.getElementById('no-dash-recent-leaves');
    if (!tbody) return;
    
    let leaves = DB.getLeaves();
    
    // Filter leaves for the specific portal context
    if (currentAdminPortal === 'mentor') {
        leaves = leaves.filter(l => ['Pending', 'Mentor Approved', 'HOD Approved', 'Approved', 'Rejected', 'Cancelled'].includes(l.status));
    } else if (currentAdminPortal === 'hod') {
        leaves = leaves.filter(l => ['Mentor Approved', 'HOD Approved', 'Approved', 'Rejected', 'Cancelled'].includes(l.status));
    } else if (currentAdminPortal === 'principal') {
        leaves = leaves.filter(l => ['HOD Approved', 'Approved', 'Rejected', 'Cancelled'].includes(l.status));
    }
    
    if (dashboardSearchFilters.name) {
        leaves = leaves.filter(l => {
            const student = DB.getStudentById(l.studentId);
            return student && student.name.toLowerCase().includes(dashboardSearchFilters.name);
        });
    }
    
    if (dashboardSearchFilters.status) {
        // Map status parameter to backend status
        const config = PORTAL_CONFIG[currentAdminPortal || 'mentor'];
        if (dashboardSearchFilters.status === 'Pending') {
            leaves = leaves.filter(l => l.status === config.pendingStatus);
        } else if (dashboardSearchFilters.status === 'Approved') {
            if (currentAdminPortal === 'mentor') {
                leaves = leaves.filter(l => ['Mentor Approved', 'HOD Approved', 'Approved'].includes(l.status));
            } else if (currentAdminPortal === 'hod') {
                leaves = leaves.filter(l => ['HOD Approved', 'Approved'].includes(l.status));
            } else if (currentAdminPortal === 'principal') {
                leaves = leaves.filter(l => l.status === 'Approved');
            }
        } else {
            leaves = leaves.filter(l => l.status === dashboardSearchFilters.status);
        }
    }
    
    if (dashboardSearchFilters.dateFrom) {
        leaves = leaves.filter(l => l.fromDate >= dashboardSearchFilters.dateFrom);
    }
    
    if (dashboardSearchFilters.dateTo) {
        leaves = leaves.filter(l => l.toDate <= dashboardSearchFilters.dateTo);
    }
    
    const sorted = [...leaves].sort((a, b) => b.leaveId - a.leaveId).slice(0, 6);
    
    if (sorted.length === 0) {
        tbody.innerHTML = '';
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        tbody.innerHTML = sorted.map(l => {
            const student = DB.getStudentById(l.studentId);
            const studentName = student ? student.name : 'Unknown';
            const leaveType = getLeaveType(l.reason);
            const dateStr = `${formatDateShort(l.fromDate)} - ${formatDateShort(l.toDate)}`;
            
            return `
                <tr>
                    <td style="color: var(--text-primary); font-weight: 500;">${studentName}</td>
                    <td>${leaveType}</td>
                    <td>${dateStr}</td>
                    <td>${statusBadge(l.status)}</td>
                </tr>
            `;
        }).join('');
    }
}

let selectedReportFormat = 'pdf';
function setReportFormat(format, btn) {
    selectedReportFormat = format;
    const buttons = btn.closest('.format-buttons').querySelectorAll('.format-btn');
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

function downloadDashboardReport() {
    const typeSelect = document.getElementById('report-type-select');
    const type = typeSelect ? typeSelect.value : 'summary';
    adminExportReport(type, selectedReportFormat);
}

function toggleMiniFaq(element) {
    const faqItem = element.closest('.faq-item-mini');
    if (faqItem) {
        faqItem.classList.toggle('active');
        const icon = faqItem.querySelector('.faq-icon-mini');
        if (icon) {
            icon.textContent = faqItem.classList.contains('active') ? '−' : '+';
        }
    }
}

function toggleAllFaqs() {
    const items = document.querySelectorAll('.faq-item-mini');
    const anyActive = Array.from(items).some(item => item.classList.contains('active'));
    items.forEach(item => {
        const icon = item.querySelector('.faq-icon-mini');
        if (anyActive) {
            item.classList.remove('active');
            if (icon) icon.textContent = '+';
        } else {
            item.classList.add('active');
            if (icon) icon.textContent = '−';
        }
    });
}

function triggerQuickAction(action) {
    if (action === 'apply') {
        showAdminPage('manage-leaves');
    } else if (action === 'leaves') {
        showAdminPage('manage-leaves');
    } else if (action === 'calendar') {
        showToast('Viewing full leave calendar grid.', 'info');
    } else if (action === 'notifications') {
        showAdminPage('activity-logs');
    }
}

function handleGlobalSearch() {
    const term = document.getElementById('global-search').value.toLowerCase().trim();
    const manageSearch = document.getElementById('search-student');
    if (manageSearch) {
        manageSearch.value = term;
        showAdminPage('manage-leaves');
        filterAdminLeaves();
    }
}

function handleStudentGlobalSearch() {
    const term = document.getElementById('student-global-search').value.toLowerCase().trim();
    showToast('Searching leaves: ' + term, 'info');
}

function refreshManageLeaves() {
    filterAdminLeaves();
}

function filterAdminLeaves() {
    const searchTerm = (document.getElementById('search-student').value || '').toLowerCase();
    const deptFilter = document.getElementById('filter-department').value;
    const statusFilter = document.getElementById('filter-status').value;

    let leaves = DB.getLeaves();
    const config = PORTAL_CONFIG[currentAdminPortal || 'mentor'];

    // Filter leaves based on portal context first
    if (currentAdminPortal === 'mentor') {
        leaves = leaves.filter(l => ['Pending', 'Mentor Approved', 'HOD Approved', 'Approved', 'Rejected', 'Cancelled'].includes(l.status));
    } else if (currentAdminPortal === 'hod') {
        leaves = leaves.filter(l => ['Mentor Approved', 'HOD Approved', 'Approved', 'Rejected', 'Cancelled'].includes(l.status));
    } else if (currentAdminPortal === 'principal') {
        leaves = leaves.filter(l => ['HOD Approved', 'Approved', 'Rejected', 'Cancelled'].includes(l.status));
    }

    // Enrich with student data
    leaves = leaves.map(l => {
        const student = DB.getStudentById(l.studentId);
        return { ...l, student };
    });

    // Filter
    if (searchTerm) {
        leaves = leaves.filter(l =>
            (l.student && (l.student.name.toLowerCase().includes(searchTerm) ||
            l.student.studentId.toLowerCase().includes(searchTerm)))
        );
    }
    if (deptFilter) {
        leaves = leaves.filter(l => l.student && l.student.department === deptFilter);
    }
    if (statusFilter) {
        if (statusFilter === 'Pending') {
            leaves = leaves.filter(l => l.status === config.pendingStatus);
        } else if (statusFilter === 'Approved') {
            if (currentAdminPortal === 'mentor') {
                leaves = leaves.filter(l => ['Mentor Approved', 'HOD Approved', 'Approved'].includes(l.status));
            } else if (currentAdminPortal === 'hod') {
                leaves = leaves.filter(l => ['HOD Approved', 'Approved'].includes(l.status));
            } else if (currentAdminPortal === 'principal') {
                leaves = leaves.filter(l => l.status === 'Approved');
            }
        } else {
            leaves = leaves.filter(l => l.status === statusFilter);
        }
    }

    const sorted = [...leaves].sort((a, b) => b.leaveId - a.leaveId);
    const tbody = document.getElementById('manage-leaves-body');
    const emptyState = document.getElementById('no-manage-leaves');

    if (sorted.length === 0) {
        tbody.innerHTML = '';
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        tbody.innerHTML = sorted.map((l, i) => `
            <tr>
                <td>${sorted.length - i}</td>
                <td style="color: var(--text-primary); font-weight: 500;">${l.student ? l.student.name : 'Unknown'}</td>
                <td>${l.student ? l.student.studentId : 'N/A'}</td>
                <td>${l.student ? l.student.department : 'N/A'}</td>
                <td>${formatDate(l.fromDate)}</td>
                <td>${formatDate(l.toDate)}</td>
                <td>${l.totalDays}</td>
                <td>${truncateText(l.reason, 25)}</td>
                <td>${statusBadge(l.status)}</td>
                <td>
                    ${l.status === config.pendingStatus ? `
                        <div class="action-buttons">
                            <button class="btn-action btn-approve" onclick="adminAction(${l.leaveId}, '${config.approveStatus}')">Approve</button>
                            <button class="btn-action btn-reject" onclick="adminAction(${l.leaveId}, '${config.rejectStatus}')">Reject</button>
                        </div>
                    ` : '—'}
                </td>
            </tr>
        `).join('');
    }
}

function adminAction(leaveId, status) {
    const leave = DB.getLeaves().find(l => l.leaveId === leaveId);
    const student = leave ? DB.getStudentById(leave.studentId) : null;
    
    DB.updateLeaveStatus(leaveId, status);
    
    // Log the activity
    if (student) {
        let action = 'processed';
        if (status === 'Rejected') {
            action = 'rejected';
        } else if (status === 'Mentor Approved') {
            action = 'mentor approved';
        } else if (status === 'HOD Approved') {
            action = 'hod approved';
        } else if (status === 'Approved') {
            action = 'approved';
        }
        const details = `Leave request from ${formatDate(leave.fromDate)} to ${formatDate(leave.toDate)} was ${status.toLowerCase()}`;
        logActivity(action, student.name, details);
        
        // Add notification
        addNotification(
            'Leave ' + status,
            `Your leave request from ${formatDate(leave.fromDate)} has been ${status.toLowerCase()}.`,
            status === 'Approved' ? 'approval' : 'rejection',
            leaveId
        );
    }
    
    refreshAdminDashboard();
    refreshManageLeaves();
    showToast(`Leave request ${status.toLowerCase()}.`, 'success');
}

// ===== UTILITY FUNCTIONS =====
function formatDate(dateStr) {
    if (!dateStr) return '—';
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function truncateText(text, maxLen) {
    if (!text) return '';
    return text.length > maxLen ? text.substring(0, maxLen) + '...' : text;
}

function statusBadge(status) {
    const cls = status.toLowerCase().replace(/\s+/g, '-');
    return `<span class="status-badge status-${cls}"><span class="status-dot"></span>${status}</span>`;
}

function animateNumber(elementId, targetValue) {
    const el = document.getElementById(elementId);
    if (!el) return;
    const duration = 600;
    const start = parseInt(el.textContent) || 0;
    const increment = targetValue - start;
    if (increment === 0) { el.textContent = targetValue; return; }
    const startTime = performance.now();

    function step(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(start + increment * eased);
        if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const msgEl = toast.querySelector('.toast-message');
    const iconEl = toast.querySelector('.toast-icon');

    toast.className = 'toast toast-' + type;
    msgEl.textContent = message;
    iconEl.textContent = type === 'success' ? '✓' : '✕';

    // Force re-animation
    toast.style.animation = 'none';
    toast.offsetHeight;
    toast.style.animation = '';

    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

// ===== LANDING ANIMATION =====
function animateHeroStats() {
    // Support both old hero-stat-number and new lp-stat-num classes
    document.querySelectorAll('.hero-stat-number, .lp-stat-num').forEach(el => {
        const target = parseInt(el.getAttribute('data-count'));
        if (!target) return;
        animateCountUp(el, target);
    });
}

function animateCountUp(el, target) {
    const duration = 1500;
    const startTime = performance.now();

    function step(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased);
        if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

// ===== CALENDAR FUNCTIONALITY =====
let currentCalendarMonth = new Date().getMonth();
let currentCalendarYear = new Date().getFullYear();

function generateCalendar() {
    if (!currentUser || currentRole !== 'student') return;
    
    const leaves = DB.getStudentLeaves(currentUser.id);
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                        'July', 'August', 'September', 'October', 'November', 'December'];
    
    document.getElementById('calendar-month').textContent = monthNames[currentCalendarMonth] + ' ' + currentCalendarYear;
    
    const firstDay = new Date(currentCalendarYear, currentCalendarMonth, 1).getDay();
    const daysInMonth = new Date(currentCalendarYear, currentCalendarMonth + 1, 0).getDate();
    
    let html = '';
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    dayNames.forEach(day => {
        html += '<div class="calendar-day-header">' + day + '</div>';
    });
    
    for (let i = 0; i < firstDay; i++) {
        html += '<div class="calendar-day empty"></div>';
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = currentCalendarYear + '-' + String(currentCalendarMonth + 1).padStart(2, '0') + '-' + String(day).padStart(2, '0');
        const leaveOnDate = leaves.find(l => {
            const fromDate = new Date(l.fromDate);
            const toDate = new Date(l.toDate);
            const checkDate = new Date(dateStr);
            return checkDate >= fromDate && checkDate <= toDate;
        });
        
        let statusClass = '';
        if (leaveOnDate) {
            let statusName = leaveOnDate.status;
            if (['Mentor Approved', 'HOD Approved'].includes(statusName)) {
                statusClass = 'calendar-day-pending';
            } else {
                statusClass = 'calendar-day-' + statusName.toLowerCase();
            }
        }
        
        html += '<div class="calendar-day ' + statusClass + '" title="' + dateStr + '">' + day + '</div>';
    }
    
    document.getElementById('calendar-grid').innerHTML = html;
}

function previousMonth() {
    currentCalendarMonth--;
    if (currentCalendarMonth < 0) {
        currentCalendarMonth = 11;
        currentCalendarYear--;
    }
    generateCalendar();
}

function nextMonth() {
    currentCalendarMonth++;
    if (currentCalendarMonth > 11) {
        currentCalendarMonth = 0;
        currentCalendarYear++;
    }
    generateCalendar();
}

// ===== NOTIFICATIONS SYSTEM =====
let notifications = [];

function addNotification(title, message, type = 'info', leaveId = null) {
    const notif = {
        id: Math.random().toString(36).substr(2, 9),
        title,
        message,
        type,
        leaveId,
        timestamp: new Date().toISOString(),
        read: false
    };
    notifications.unshift(notif);
    localStorage.setItem('lms_notifications', JSON.stringify(notifications));
    updateNotificationBadge();
}

function loadNotifications() {
    notifications = JSON.parse(localStorage.getItem('lms_notifications') || '[]');
    updateNotificationBadge();
    refreshNotifications();
}

function refreshNotifications() {
    if (!currentUser || currentRole !== 'student') return;
    
    const filter = document.querySelector('.notif-filter.active')?.getAttribute('data-filter') || 'all';
    let filtered = notifications;
    
    if (filter !== 'all') {
        filtered = notifications.filter(n => n.type === filter);
    }
    
    const list = document.getElementById('notifications-list');
    const empty = document.getElementById('no-notifications');
    
    if (filtered.length === 0) {
        list.innerHTML = '';
        empty.classList.remove('hidden');
    } else {
        empty.classList.add('hidden');
        list.innerHTML = filtered.map(n => `
            <div class="notification-item notif-${n.type} ${n.read ? 'read' : ''}">
                <div class="notif-icon">
                    ${n.type === 'approval' ? '✓' : n.type === 'rejection' ? '✕' : 'ℹ'}
                </div>
                <div class="notif-content">
                    <h4>${n.title}</h4>
                    <p>${n.message}</p>
                    <small>${formatTimeAgo(n.timestamp)}</small>
                </div>
                <button class="notif-close" onclick="removeNotification('${n.id}')">×</button>
            </div>
        `).join('');
    }
}

function removeNotification(id) {
    notifications = notifications.filter(n => n.id !== id);
    localStorage.setItem('lms_notifications', JSON.stringify(notifications));
    refreshNotifications();
}

function updateNotificationBadge() {
    const unreadCount = notifications.filter(n => !n.read).length;

    // Sidebar red dot indicator
    const badge = document.getElementById('student-notif-badge');
    if (badge) {
        if (unreadCount > 0) {
            badge.classList.add('visible');
        } else {
            badge.classList.remove('visible');
        }
    }

    // Header bell count badge
    const headerBadge = document.getElementById('student-header-notif-badge');
    if (headerBadge) {
        headerBadge.textContent = unreadCount;
        headerBadge.style.display = unreadCount > 0 ? 'flex' : 'none';
    }
}

// Mark all notifications as read and persist to localStorage
function markAllNotificationsAsRead() {
    let changed = false;
    notifications.forEach(n => {
        if (!n.read) {
            n.read = true;
            changed = true;
        }
    });
    if (changed) {
        localStorage.setItem('lms_notifications', JSON.stringify(notifications));
        updateNotificationBadge();
    }
}

function formatTimeAgo(timestamp) {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = now - time;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return minutes + ' minute' + (minutes > 1 ? 's' : '') + ' ago';
    if (hours < 24) return hours + ' hour' + (hours > 1 ? 's' : '') + ' ago';
    if (days < 7) return days + ' day' + (days > 1 ? 's' : '') + ' ago';
    return time.toLocaleDateString();
}

// ===== REPORTS & EXPORT =====
function exportReport(reportType, format) {
    if (!currentUser) return;
    
    const leaves = DB.getStudentLeaves(currentUser.id);
    let content = '';
    
    if (reportType === 'summary') {
        content = generateSummaryReport(leaves);
    } else if (reportType === 'monthly') {
        content = generateMonthlyReport(leaves);
    } else if (reportType === 'detailed') {
        content = generateDetailedReport(leaves);
    }
    
    if (format === 'pdf') {
        downloadPDF(content, 'leave-' + reportType + '.pdf');
    } else if (format === 'excel') {
        downloadExcel(leaves, 'leave-' + reportType + '.xlsx');
    }
    
    showToast('Report exported successfully!', 'success');
}

function generateSummaryReport(leaves) {
    const total = leaves.length;
    const approved = leaves.filter(l => l.status === 'Approved').length;
    const pending = leaves.filter(l => ['Pending', 'Mentor Approved', 'HOD Approved'].includes(l.status)).length;
    const rejected = leaves.filter(l => l.status === 'Rejected').length;
    
    return `
        LEAVE SUMMARY REPORT
        Generated: ${new Date().toLocaleDateString()}
        
        Total Applications: ${total}
        Approved: ${approved}
        Pending: ${pending}
        Rejected: ${rejected}
        
        Details:
        ${leaves.map(l => `${formatDate(l.fromDate)} to ${formatDate(l.toDate)} - ${l.totalDays} days (${l.status})`).join('\n')}
    `;
}

function generateMonthlyReport(leaves) {
    return `
        MONTHLY LEAVE ANALYTICS
        Generated: ${new Date().toLocaleDateString()}
        
        Leave Breakdown by Month
    `;
}

function generateDetailedReport(leaves) {
    return `
        DETAILED LEAVE REPORT
        Student: ${currentUser.name}
        Department: ${currentUser.department}
        Generated: ${new Date().toLocaleDateString()}
        
        ${leaves.map(l => `
        Leave ID: ${l.leaveId}
        From: ${formatDate(l.fromDate)}
        To: ${formatDate(l.toDate)}
        Days: ${l.totalDays}
        Reason: ${l.reason}
        Status: ${l.status}
        Applied: ${formatDate(l.appliedDate)}
        `).join('\n---\n')}
    `;
}

function downloadPDF(content, filename) {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

function downloadExcel(leaves, filename) {
    let csv = 'Leave ID,From Date,To Date,Days,Reason,Status,Applied Date\n';
    leaves.forEach(l => {
        csv += `${l.leaveId},${l.fromDate},${l.toDate},${l.totalDays},"${l.reason}",${l.status},${l.appliedDate}\n`;
    });
    
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

// ===== ADMIN FUNCTIONS =====
function refreshReportsPage() {
    if (!currentUser || currentRole !== 'student') return;
    
    const leaves = DB.getStudentLeaves(currentUser.id);
    const total = leaves.reduce((sum, l) => sum + l.totalDays, 0);
    const approved = leaves.filter(l => l.status === 'Approved').reduce((sum, l) => sum + l.totalDays, 0);
    const pending = leaves.filter(l => ['Pending', 'Mentor Approved', 'HOD Approved'].includes(l.status)).reduce((sum, l) => sum + l.totalDays, 0);
    const rejected = leaves.filter(l => l.status === 'Rejected').reduce((sum, l) => sum + l.totalDays, 0);
    
    document.getElementById('report-total-days').textContent = total;
    document.getElementById('report-approved-days').textContent = approved;
    document.getElementById('report-pending-days').textContent = pending;
    document.getElementById('report-rejected-days').textContent = rejected;
}

function adminExportReport(reportType, format) {
    const leaves = DB.getLeaves();
    const students = DB.getStudents();
    
    if (format === 'pdf') {
        const content = `
            LEAVE MANAGEMENT ANALYTICS REPORT
            Generated: ${new Date().toLocaleDateString()}
            
            System Overview:
            - Total Leave Requests: ${leaves.length}
            - Total Students: ${students.length}
            - Approved: ${leaves.filter(l => l.status === 'Approved').length}
            - Pending: ${leaves.filter(l => l.status === 'Pending').length}
            - Rejected: ${leaves.filter(l => l.status === 'Rejected').length}
        `;
        downloadPDF(content, 'admin-analytics.pdf');
    } else {
        let csv = 'Leave ID,Student,Department,From,To,Days,Reason,Status,Applied\n';
        leaves.forEach(l => {
            const student = DB.getStudentById(l.studentId);
            csv += `${l.leaveId},${student.name},${student.department},${l.fromDate},${l.toDate},${l.totalDays},"${l.reason}",${l.status},${l.appliedDate}\n`;
        });
        const element = document.createElement('a');
        element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
        element.setAttribute('download', 'admin-analytics.csv');
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    }
}

// ===== ACTIVITY LOGS =====
let activityLogs = [];

function logActivity(action, studentName, details) {
    const log = {
        id: Math.random().toString(36).substr(2, 9),
        action,
        studentName,
        details,
        timestamp: new Date().toISOString()
    };
    activityLogs.unshift(log);
    localStorage.setItem('lms_activity_logs', JSON.stringify(activityLogs));
}

function loadActivityLogs() {
    activityLogs = JSON.parse(localStorage.getItem('lms_activity_logs') || '[]');
}

function refreshActivityLogs() {
    if (currentRole !== 'admin') return;
    
    let logs = [...activityLogs];
    const search = document.getElementById('log-search')?.value || '';
    const actionFilter = document.getElementById('log-action-filter')?.value || '';
    
    if (search) {
        logs = logs.filter(l => l.studentName.toLowerCase().includes(search.toLowerCase()));
    }
    if (actionFilter) {
        logs = logs.filter(l => l.action === actionFilter);
    }
    
    const list = document.getElementById('activity-logs-list');
    const empty = document.getElementById('no-activity-logs');
    
    if (logs.length === 0) {
        list.innerHTML = '';
        empty.classList.remove('hidden');
    } else {
        empty.classList.add('hidden');
        list.innerHTML = logs.map(log => `
            <div class="activity-log-item">
                <div class="log-icon log-${log.action}">
                    ${log.action === 'created' ? '+' : log.action === 'approved' ? '✓' : '✕'}
                </div>
                <div class="log-details">
                    <h4>${log.studentName}</h4>
                    <p>${log.details}</p>
                    <small>${formatTimeAgo(log.timestamp)}</small>
                </div>
            </div>
        `).join('');
    }
}

function refreshAnalytics() {
    if (currentRole !== 'admin') return;
    
    const leaves = DB.getLeaves();
    const students = DB.getStudents();
    
    // Department breakdown
    const deptStats = {};
    students.forEach(s => {
        if (!deptStats[s.department]) {
            deptStats[s.department] = 0;
        }
        const deptLeaves = leaves.filter(l => l.studentId === s.id);
        deptStats[s.department] += deptLeaves.length;
    });
    
    const deptHtml = Object.entries(deptStats).map(([dept, count]) => `
        <div class="dept-stat">
            <span>${dept}</span>
            <span class="dept-count">${count}</span>
        </div>
    `).join('');
    
    if (document.getElementById('dept-items')) {
        document.getElementById('dept-items').innerHTML = deptHtml;
    }
    
    // Top reasons
    const reasonCounts = {};
    leaves.forEach(l => {
        reasonCounts[l.reason] = (reasonCounts[l.reason] || 0) + 1;
    });
    
    const topReasons = Object.entries(reasonCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
    
    const reasonsHtml = topReasons.map(([reason, count]) => `
        <div class="reason-item">
            <span>${truncateText(reason, 40)}</span>
            <span class="reason-count">${count}</span>
        </div>
    `).join('');
    
    if (document.getElementById('reasons-list')) {
        document.getElementById('reasons-list').innerHTML = reasonsHtml;
    }
}

// ===== THEME TOGGLE =====
function toggleTheme() {
    const root = document.documentElement;
    const isDark = root.getAttribute('data-theme') !== 'light';
    const newTheme = isDark ? 'light' : 'dark';
    
    root.setAttribute('data-theme', newTheme);
    localStorage.setItem('lms_theme', newTheme);
    
    // Update icons
    const sunIcon = document.querySelector('.theme-icon-sun');
    const moonIcon = document.querySelector('.theme-icon-moon');
    if (sunIcon && moonIcon) {
        sunIcon.style.display = isDark ? 'block' : 'none';
        moonIcon.style.display = isDark ? 'none' : 'block';
    }
}

function initTheme() {
    const savedTheme = localStorage.getItem('lms_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // Update icon display on page load
    const sunIcon = document.querySelector('.theme-icon-sun');
    const moonIcon = document.querySelector('.theme-icon-moon');
    if (sunIcon && moonIcon) {
        // If theme is light, show sun; if dark, show moon
        sunIcon.style.display = savedTheme === 'light' ? 'none' : 'block';
        moonIcon.style.display = savedTheme === 'light' ? 'block' : 'none';
    }
}

// ===== FAQ TOGGLE =====
function toggleFaq(element) {
    const answer = element.nextElementSibling;
    if (answer && answer.classList.contains('faq-answer')) {
        const isOpen = answer.style.display !== 'none';
        answer.style.display = isOpen ? 'none' : 'block';
        element.classList.toggle('open');
    }
}

// ===== DATE INPUT SYNC =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize database
    DB.init();
    
    // Initialize theme
    initTheme();
    
    // Load notifications and activity logs
    loadNotifications();
    loadActivityLogs();
    
    // Setup keyboard shortcut for search focus (Ctrl+K)
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
            e.preventDefault();
            const searchInput = document.getElementById('global-search') || document.getElementById('student-global-search');
            if (searchInput) searchInput.focus();
        }
    });

    // Wire chart year filter
    const chartYearSelect = document.getElementById('chart-year-filter');
    if (chartYearSelect) {
        chartYearSelect.addEventListener('change', renderLeavesChart);
    }
    
    // Setup notification filters
    document.querySelectorAll('.notif-filter').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.notif-filter').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            refreshNotifications();
        });
    });
    
    // Setup activity log filters
    const logSearch = document.getElementById('log-search');
    const logActionFilter = document.getElementById('log-action-filter');
    if (logSearch) logSearch.addEventListener('input', refreshActivityLogs);
    if (logActionFilter) logActionFilter.addEventListener('change', refreshActivityLogs);

    // Animate hero stats
    setTimeout(animateHeroStats, 500);

    // Sync from-to dates
    const fromInput = document.getElementById('leave-from');
    const toInput = document.getElementById('leave-to');
    if (fromInput && toInput) {
        fromInput.addEventListener('change', () => {
            toInput.setAttribute('min', fromInput.value);
            if (toInput.value && toInput.value < fromInput.value) {
                toInput.value = fromInput.value;
            }
        });
    }
});
