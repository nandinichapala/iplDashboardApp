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
      <PieChartComponent width="100%" height={350}>
        <Pie
          cx="70%"
          cy="40%"
          data={data}
          startAngle={0}
          endAngle={360}
          innerRadius="40%"
          outerRadius="70%"
          dataKey="count"
        >
          <Cell key="Won" name="Won" fill={colorList[0]} />
          <Cell key="Lost" name="Lost" fill={colorList[1]} />
          <Cell key="Drawn" name="Drawn" fill={colorList[2]} />
        </Pie>
        <Tooltip />
        <Legend
          iconType="circle"
          layout="vertical"
          verticalAlign="middle"
          align="right"
        />
      </PieChartComponent>
    </div>
  )
}

export default PieChart
