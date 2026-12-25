
import { useMemo, useState } from "react";
import "./ReportsAnalytics.css";

const monthlyData = [
  { month: "Jul", created: 320, completed: 285, confirmed: 9200, redistributed: 8100 },
  { month: "Aug", created: 355, completed: 325, confirmed: 10500, redistributed: 9300 },
  { month: "Sep", created: 390, completed: 355, confirmed: 11800, redistributed: 10500 },
  { month: "Oct", created: 430, completed: 390, confirmed: 13200, redistributed: 11900 },
  { month: "Nov", created: 465, completed: 425, confirmed: 14500, redistributed: 13200 },
  { month: "Dec", created: 492, completed: 455, confirmed: 13250, redistributed: 11710 },
];

const restaurants = [
  {
    name: "Himalayan Hearth Kitchen",
    surplus: "412.5 kg",
    completed: 35,
    rate: "94.2%",
  },
  {
    name: "Patan Courtyard Bistro",
    surplus: "386.0 kg",
    completed: 31,
    rate: "92.8%",
  },
  {
    name: "Narayani Spice Kitchen",
    surplus: "340.5 kg",
    completed: 29,
    rate: "96.0%",
  },
];

const dateRanges = ["Last 7 Days", "Last 30 Days", "Last 6 Months", "Custom Date Range"];

function LineChart({ data }) {
  const width = 520;
  const height = 190;
  const left = 35;
  const right = 490;
  const top = 22;
  const bottom = 150;
  const maxValue = Math.max(...data.map((item) => item.created)) * 1.15;
  const x = (index) =>
  left + (index * (right - left)) / Math.max(data.length - 1, 1);
  const y = (value) => bottom - (value / maxValue) * (bottom - top);

  const createdPoints = data
    .map((item, index) => `${x(index)},${y(item.created)}`)
    .join(" ");

  const completedPoints = data
    .map((item, index) => `${x(index)},${y(item.completed)}`)
    .join(" ");

  return (
    <svg
      className="reports-line-chart"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Monthly donations created compared with completed donations"
    >
      {[0, 1, 2, 3].map((line) => {
        const position = top + (line * (bottom - top)) / 3;

        return (
          <line
            key={line}
            x1={left - 5}
            y1={position}
            x2={right + 5}
            y2={position}
            className="chart-grid-line"
          />
        );
      })}

      <polyline points={createdPoints} className="chart-line-created" />
      <polyline points={completedPoints} className="chart-line-completed" />

      {data.map((item, index) => (
        <g key={item.month}>
          <circle
            cx={x(index)}
            cy={y(item.created)}
            r="3"
            className="chart-point-created"
          />
          <circle
            cx={x(index)}
            cy={y(item.completed)}
            r="3"
            className="chart-point-completed"
          />
          <text
            x={x(index)}
            y="174"
            textAnchor="middle"
            className="chart-month-label"
          >
            {item.month}
          </text>
        </g>
      ))}
    </svg>
  );
}

function BarChart({ data }) {
  const width = 520;
  const height = 190;
  const top = 22;
  const bottom = 150;
  const maxValue = Math.max(
    ...data.map((item) => item.confirmed)
  ) * 1.12;

  const groupWidth = 455 / data.length;
  const barWidth = 17;

  return (
    <svg
      className="reports-bar-chart"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Monthly confirmed surplus compared with redistributed food"
    >
      {[0, 1, 2, 3].map((line) => {
        const position = top + (line * (bottom - top)) / 3;

        return (
          <line
            key={line}
            x1="30"
            y1={position}
            x2="495"
            y2={position}
            className="chart-grid-line"
          />
        );
      })}

      {data.map((item, index) => {
        const center = 45 + index * groupWidth + groupWidth / 2;
        const confirmedHeight = (item.confirmed / maxValue) * (bottom - top);
        const redistributedHeight =
          (item.redistributed / maxValue) * (bottom - top);

        return (
          <g key={item.month}>
            <rect
              x={center - barWidth - 2}
              y={bottom - confirmedHeight}
              width={barWidth}
              height={confirmedHeight}
              rx="3"
              className="chart-bar-confirmed"
            />
            <rect
              x={center + 2}
              y={bottom - redistributedHeight}
              width={barWidth}
              height={redistributedHeight}
              rx="3"
              className="chart-bar-redistributed"
            />
            <text
              x={center}
              y="174"
              textAnchor="middle"
              className="chart-month-label"
            >
              {item.month}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function ReportsAnalytics() {
  const [selectedRange, setSelectedRange] = useState("Last 6 Months");
  const [startDate, setStartDate] = useState("2026-07-01");
  const [endDate, setEndDate] = useState("2026-12-11");

  const displayedData = useMemo(() => {
    if (selectedRange === "Last 7 Days") {
      return monthlyData.slice(-1);
    }

    if (selectedRange === "Last 30 Days") {
      return monthlyData.slice(-2);
    }

    return monthlyData;
  }, [selectedRange]);

  const dateLabel =
    selectedRange === "Last 7 Days"
      ? "Showing last 7 days"
      : selectedRange === "Last 30 Days"
        ? "Showing last 30 days"
        : selectedRange === "Custom Date Range"
          ? `Showing ${startDate} – ${endDate}`
          : "Showing: 01 Jul 2026 – 11 Dec 2026";

  const exportCSV = () => {
    const headers = [
      "Restaurant",
      "Confirmed Surplus",
      "Completed Donations",
      "Redistribution Rate",
    ];

    const rows = restaurants.map((restaurant) => [
      restaurant.name,
      restaurant.surplus,
      restaurant.completed,
      restaurant.rate,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "foodsync-reports.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const exportReport = () => {
    window.print();
  };

  return (
    <div className="reports-analytics">
      <section className="reports-toolbar">
        <div className="reports-date-options">
          {dateRanges.map((range) => (
            <button
              key={range}
              className={
                selectedRange === range ? "date-range-active" : ""
              }
              onClick={() => setSelectedRange(range)}
            >
              {range}
            </button>
          ))}
        </div>

        <span className="reports-date-label">{dateLabel}</span>
      </section>

      {selectedRange === "Custom Date Range" && (
        <section className="reports-custom-dates">
          <label>
            Start Date
            <input
              type="date"
              value={startDate}
              max={endDate}
              onChange={(event) => setStartDate(event.target.value)}
            />
          </label>

          <label>
            End Date
            <input
              type="date"
              value={endDate}
              min={startDate}
              onChange={(event) => setEndDate(event.target.value)}
            />
          </label>
        </section>
      )}

      <section className="reports-stats-grid">
        <div className="reports-stat-card">
          <span>Total Restaurants</span>
          <strong>312</strong>
        </div>

        <div className="reports-stat-card">
          <span>Organisations</span>
          <strong>89</strong>
        </div>

        <div className="reports-stat-card">
          <span>Total Donations</span>
          <strong>4,920</strong>
        </div>

        <div className="reports-stat-card">
          <span>Completed</span>
          <strong>4,615</strong>
        </div>

        <div className="reports-stat-card">
          <span>Confirmed Surplus</span>
          <strong>82,450 kg</strong>
        </div>

        <div className="reports-stat-card">
          <span>Redistributed</span>
          <strong>74,210 kg</strong>
        </div>
      </section>

      <section className="reports-charts-grid">
        <div className="reports-chart-card">
          <div className="reports-chart-heading">
            <h3>Donation Trends (Monthly)</h3>
            <span>Created vs Completed</span>
          </div>

          <div className="reports-chart-legend">
            <span><i className="legend-created" />Created</span>
            <span><i className="legend-completed" />Completed</span>
          </div>

          <LineChart data={displayedData} />
        </div>

        <div className="reports-chart-card">
          <div className="reports-chart-heading">
            <h3>Food Redistribution Trends (kg)</h3>
            <span>Confirmed vs Redistributed</span>
          </div>

          <div className="reports-chart-legend">
            <span><i className="legend-confirmed" />Confirmed</span>
            <span><i className="legend-redistributed" />Redistributed</span>
          </div>

          <BarChart data={displayedData} />
        </div>
      </section>

      <section className="reports-contributors-card">
        <div className="reports-contributors-heading">
          <h3>Top Contributing Restaurants</h3>
          <span>Sample Data (Nepal)</span>
        </div>

        <div className="reports-table-scroll">
          <table className="reports-table">
            <thead>
              <tr>
                <th>Restaurant</th>
                <th>Confirmed Surplus</th>
                <th>Completed Donations</th>
                <th>Redistribution Rate</th>
              </tr>
            </thead>

            <tbody>
              {restaurants.map((restaurant) => (
                <tr key={restaurant.name}>
                  <td className="reports-restaurant-name">
                    {restaurant.name}
                  </td>
                  <td>{restaurant.surplus}</td>
                  <td>{restaurant.completed}</td>
                  <td className="reports-rate">{restaurant.rate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="reports-export-actions">
        <button onClick={exportCSV}>Export CSV</button>
        <button onClick={exportReport}>Export Report</button>
      </div>
    </div>
  );
}

export default ReportsAnalytics;
