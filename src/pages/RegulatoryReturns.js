import React from 'react';
import { FaShieldAlt, FaChartPie, FaBell, FaClipboardList, FaUsers, FaSearch, FaRegCalendarAlt, FaHistory, FaFileAlt } from 'react-icons/fa';
import { BsCheckSquareFill } from 'react-icons/bs';
import './RegulatoryReturns.css';
    


const dummyRegulatoryReturns = [
    {
        id: 1,
        returnName: "AML/CFT Training & Attestation Summary",
        regulator: "RBZ",
        frequency: "Quarterly",
        period: "Q2 2026",
        dueDate: "14-JUN-2026",
        countdown: "3d late",
        status: "Overdue",
        owner: "Compliance"
    },
    {
        id: 2,
        returnName: "Wire Transfer Report",
        regulator: "FIU",
        frequency: "Monthly",
        period: "May 2026",
        dueDate: "16-JUN",
        countdown: "1d late",
        status: "Overdue",
        owner: "Operations"
    },
    {
        id: 3,
        returnName: "Cash Threshold Report",
        regulator: "FIU",
        frequency: "Daily",
        period: "17-Jun",
        dueDate: "17-JUN",
        countdown: "Today",
        status: "Due",
        owner: "Operations"
    },
    {
        id: 4,
        returnName: "Large Foreign Currency Movements",
        regulator: "RBZ",
        frequency: "Weekly",
        period: "1d",
        dueDate: "18-JUN",
        countdown: "1d",
        status: "Due",
        owner: "Treasury"
    },
    {
        id: 5,
        returnName: "Suspicious Transaction Reports",
        regulator: "FIU",
        frequency: "Event Driven",
        period: "2d",
        dueDate: "19-JUN",
        countdown: "2d",
        status: "Due",
        owner: "MLRO"
    },
    {
        id: 6,
        returnName: "Targeted Financial Sanctions Attestation",
        regulator: "RBZ",
        frequency: "Monthly",
        period: "4d",
        dueDate: "21-JUN",
        countdown: "4d",
        status: "Due",
        owner: "Compliance"
    },
    {
        id: 7,
        returnName: "AML/CFT Risk & Compliance Return",
        regulator: "RBZ",
        frequency: "Quarterly",
        period: "13d",
        dueDate: "30-JUN",
        countdown: "13d",
        status: "Scheduled",
        owner: "Compliance"
    },
    {
        id: 8,
        returnName: "PEP Register Update",
        regulator: "FIU",
        frequency: "Quarterly",
        period: "20d",
        dueDate: "07-JUL",
        countdown: "20d",
        status: "Scheduled",
        owner: "Compliance"
    },
    {
        id: 9,
        returnName: "Annual ML/TF Risk Assessment",
        regulator: "FIU",
        frequency: "Annual",
        period: "40d",
        dueDate: "27-JUL",
        countdown: "40d",
        status: "Scheduled",
        owner: "MLRO"
    }
];



const SummaryCard = ({ value, label, colorClass }) => (
    <div className="summary-card">
        <div className={`summary-card-value ${colorClass}`}>{value}</div>
        <div className="summary-card-label">{label}</div>
    </div>
);

const Calendar = () => {
    const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const dates = [
        null, null, null, null, null, null, 1,
        2, 3, 4, 5, 6, 7, 8,
        9, 10, 11, 12, 13, { date: 14, event: "RBZ-TRN", color: "red" }, 15,
        { date: 16, event: "FIU-TFR", color: "gold" }, { date: 17, event: "FIU-CTR", color: "gold", today: true }, { date: 18, event: "RBZ-LFC", color: "blue" }, { date: 19, event: "FIU-STR", color: "gold" }, 20, { date: 21, event: "RBZ-SANC", color: "blue" },
        22, 23, 24, 25, 26, 27, 28,
        29, { date: 30, event: "RBZ-AML", color: "blue" }, null, null, null, null, null
    ];

    return (
        <div className="calendar-card">
            <div className="calendar-header">
                <h3>FILING CALENDAR</h3>
                <p>June 2026 · RBZ & FIU due dates</p>
            </div>
            <div className="calendar-grid">
                {daysOfWeek.map(day => (
                    <div key={day} className="calendar-day-name">{day}</div>
                ))}
                {dates.map((day, index) => (
                    <div key={index} className={`calendar-cell ${day && day.today ? 'today' : ''} ${!day ? 'empty-cell' : ''}`}>
                        {day && <div className="calendar-date">{day.date}</div>}
                        {day && day.event && (
                            <div className={`calendar-event-chip ${day.color}`}>
                                {day.event}
                            </div>
                        )}
                    </div>
                ))}
            </div>
            <div className="calendar-legend">
                <div className="calendar-legend-item">
                    <span className="color-box pink"></span> Overdue
                </div>
                <div className="calendar-legend-item">
                    <span className="color-box yellow"></span> Due Soon
                </div>
                <div className="calendar-legend-item">
                    <span className="color-box green"></span> Scheduled
                </div>
            </div>
        </div>
    );
};

const RegulatoryReturnsTable = ({ data }) => (
    <div className="table-card">
        <table className="regulatory-table">
            <thead>
                <tr>
                    <th>Return</th>
                    <th>Regulator</th>
                    <th>Frequency</th>
                    <th>Period</th>
                    <th>Due</th>
                    <th>Countdown</th>
                    <th>Status</th>
                    <th>Owner</th>
                </tr>
            </thead>
            <tbody>
                {data.map(item => (
                    <tr key={item.id}>
                        <td>{item.returnName}</td>
                        <td className="regulator-cell">
                            <span className={`regulator-badge ${item.regulator.toLowerCase()}`}>{item.regulator}</span>
                        </td>
                        <td>{item.frequency}</td>
                        <td>{item.period}</td>
                        <td>{item.dueDate}</td>
                        <td><span className="countdown-badge">{item.countdown}</span></td>
                        <td>
                            <span className={`status-badge ${item.status.toLowerCase().replace(' ', '-')}`}>{item.status}</span>
                        </td>
                        <td>{item.owner}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const RegulatoryReturns = () => {
    return (
        <div id="dashboard-container">
          
            <div className="main-content">
             
                <div className="content-area">
                    <div className="header">
                        <div className="header-left">
                            <span className="label">REPORT • RBZ & FIU OBLIGATIONS</span>
                            <h1>Regulatory Returns</h1>
                            <p>Statutory AML/CFT submissions to the Reserve Bank of Zimbabwe and the Financial Intelligence Unit, tracked against filing deadlines.</p>
                        </div>
                        <div className="header-right">
                            <button className="filing-button">
                                <FaRegCalendarAlt />
                                Filing Calendar
                            </button>
                        </div>
                    </div>

                    <div className="summary-cards">
                        <SummaryCard value="2" label="OVERDUE" colorClass="red" />
                        <SummaryCard value="4" label="DUE < 4 DAYS" colorClass="orange" />
                        <SummaryCard value="5" label="FIU RETURNS" colorClass="dark" />
                        <SummaryCard value="4" label="RBZ RETURNS" colorClass="dark" />
                    </div>

                    <Calendar />

                    <RegulatoryReturnsTable data={dummyRegulatoryReturns} />
                </div>
            </div>
        </div>
    );
};

export default RegulatoryReturns;