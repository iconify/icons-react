import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a96v8otex.css';
import '../../css/p/pi-uztt8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a96v8otex"/><path class="pi-uztt8y"/></g>`,
		"fallback": "nodo:wifi-check",
	});
}

export default Component;
