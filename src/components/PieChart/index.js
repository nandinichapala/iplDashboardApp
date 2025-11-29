import {
  PieChart as PieChartComponent,
  Pie,
  Cell,
  Legend,
  Tooltip,
} from 'recharts'

import './index.css'

const colorList = ['#07ad2e', '#e80707', '#fab216']

const PieChart = props => {
  const {data} = props
  return (
    <div className="pie-chart-container">
      <PieChartComponent width={400} height={400}>
        <Pie
          cx="70%"
          cy="40%"
          data={data}
          startAngle={0}
          endAngle={360}
          innerRadius="40%"
          outerRadius="70%"
          dataKey="value"
          label
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colorList[index]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend
          iconType="circle"
          layout="vertical"
          verticalAlign="bottom"
          align="right"
        />
      </PieChartComponent>
    </div>
  )
}

export default PieChart
