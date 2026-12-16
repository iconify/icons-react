import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/d/dt6o0ge0b.css';
import '../../css/n/n-pjrh03k.css';
import '../../css/w/wt5zwjbhk.css';
import '../../css/p/px0xolhiy.css';
import '../../css/n/ny273ih0v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="dt6o0ge0b wm-shadow"/><path class="n-pjrh03k wm-shadow"/><path class="wt5zwjbhk"/><path class="px0xolhiy"/><path class="ny273ih0v"/></g>`,
		"fallback": "withicons-brutal:thermometer-sun",
	});
}

export default Component;
