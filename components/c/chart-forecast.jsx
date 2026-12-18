import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cw36_6mco.css';
import '../../css/d/dyb1zb0pr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cw36_6mco"/><path class="dyb1zb0pr"/><line x1="15.5" x2="16.5" y1="11.5" y2="10.5"/><line x1="18.5" x2="19.5" y1="8.5" y2="7.5"/></g>`,
		"fallback": "nodo:chart-forecast",
	});
}

export default Component;
