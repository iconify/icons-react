import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xso1tub4y.css';
import '../../css/m/may8npbbg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xso1tub4y"/><path class="may8npbbg"/></g>`,
		"fallback": "nodo:lemon",
	});
}

export default Component;
