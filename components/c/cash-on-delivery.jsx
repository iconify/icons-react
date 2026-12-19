import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/szzn4dbpr.css';
import '../../css/j/j5tk6acic.css';
import '../../css/l/lh-6o-bzq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="szzn4dbpr"/><circle class="j5tk6acic"/><path class="lh-6o-bzq"/></g>`,
		"fallback": "siunta:cash-on-delivery",
	});
}

export default Component;
