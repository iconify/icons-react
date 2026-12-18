import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i61z3eb5g.css';
import '../../css/s/sv3e5m-jy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i61z3eb5g"/><line x1="10.5" x2="17.5" y1="8.5" y2="8.5"/><path class="sv3e5m-jy"/></g>`,
		"fallback": "nodo:logs-search",
	});
}

export default Component;
