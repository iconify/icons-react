import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rm7ym-bwg.css';
import '../../css/j/jbdwmh6xx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rm7ym-bwg"/><path class="jbdwmh6xx"/></g>`,
		"fallback": "siunta:coupon-percent",
	});
}

export default Component;
