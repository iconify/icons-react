import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c5-6_hbbw.css';
import '../../css/j/jbdwmh6xx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c5-6_hbbw"/><path class="jbdwmh6xx"/></g>`,
		"fallback": "siunta:receipt-percent",
	});
}

export default Component;
