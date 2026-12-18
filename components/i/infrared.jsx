import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/ry7n7vb5c.css';
import '../../css/h/hpk9s8kqr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ry7n7vb5c"/><line x1="7" x2="17" y1="17" y2="17"/><path class="hpk9s8kqr"/></g>`,
		"fallback": "nodo:infrared",
	});
}

export default Component;
