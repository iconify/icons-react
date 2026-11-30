import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wn3hrnv1u.css';
import '../../css/h/hgjyjobhk.css';
import '../../css/o/ojgzq0kcc.css';
import '../../css/o/okp7pp4nk.css';
import '../../css/x/xvppc9blj.css';
import '../../css/d/dqsxfmbxy.css';
import '../../css/g/gdp2g7buv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wn3hrnv1u"/><path class="hgjyjobhk"/><path class="ojgzq0kcc"/><path class="okp7pp4nk"/><path class="xvppc9blj"/><path class="dqsxfmbxy"/><path class="gdp2g7buv"/></g>`,
		"fallback": "kineticons:square-kanban-plus-duotone",
	});
}

export default Component;
