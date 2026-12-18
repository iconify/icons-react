import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fk2h9t0eg.css';
import '../../css/u/u5yk1nbnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fk2h9t0eg"/><path class="u5yk1nbnt"/></g>`,
		"fallback": "nodo:chart-pie",
	});
}

export default Component;
