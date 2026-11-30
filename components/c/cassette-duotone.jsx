import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qkyfnnbsc.css';
import '../../css/o/o3h51z8ku.css';
import '../../css/l/l0v-b4kbr.css';
import '../../css/k/kqi_3ibgw.css';
import '../../css/k/ki8hq3b_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qkyfnnbsc"/><path class="qkyfnnbsc"/><path class="o3h51z8ku"/><path class="l0v-b4kbr"/><path class="kqi_3ibgw"/><path class="ki8hq3b_g"/></g>`,
		"fallback": "kineticons:cassette-duotone",
	});
}

export default Component;
