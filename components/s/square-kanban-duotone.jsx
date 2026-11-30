import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/g/gdp2g7buv.css';
import '../../css/h/hgjyjobhk.css';
import '../../css/u/ulau2cc-l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="gdp2g7buv"/><path class="hgjyjobhk"/><path class="ulau2cc-l"/></g>`,
		"fallback": "kineticons:square-kanban-duotone",
	});
}

export default Component;
