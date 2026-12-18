import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v6zfc1b6p.css';
import '../../css/j/j1gl6ra_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v6zfc1b6p"/><path class="j1gl6ra_n"/></g>`,
		"fallback": "nodo:hours-24",
	});
}

export default Component;
