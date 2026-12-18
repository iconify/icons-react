import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/glqdz3bbd.css';
import '../../css/f/fe6_tccpr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="glqdz3bbd"/><path class="fe6_tccpr"/></g>`,
		"fallback": "nodo:fingerprint-check",
	});
}

export default Component;
