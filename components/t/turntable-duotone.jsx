import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qkyfnnbsc.css';
import '../../css/c/cjm1etbdq.css';
import '../../css/q/q_etlubrm.css';
import '../../css/d/d3mqqbc3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qkyfnnbsc"/><path class="cjm1etbdq"/><path class="q_etlubrm"/><path class="d3mqqbc3n"/><path class="qkyfnnbsc"/></g>`,
		"fallback": "kineticons:turntable-duotone",
	});
}

export default Component;
