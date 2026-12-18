import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wvrd0rjql.css';
import '../../css/q/qzuhzib6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wvrd0rjql"/><rect class="qzuhzib6y"/></g>`,
		"fallback": "nodo:leash",
	});
}

export default Component;
