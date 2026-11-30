import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/l/lf7-kd0ku.css';
import '../../css/d/d7cpneb5s.css';
import '../../css/w/wyp7k2b7p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="lf7-kd0ku"/><path class="d7cpneb5s"/><path class="wyp7k2b7p"/></g>`,
		"fallback": "kineticons:square-chart-gantt-duotone",
	});
}

export default Component;
