import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/w4vyqp1gg.css';
import '../../css/x/x-k3rwb9z.css';
import '../../css/s/sgn2nkbpc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="w4vyqp1gg"/><path class="x-k3rwb9z"/><path class="sgn2nkbpc"/></g>`,
		"fallback": "fmicon:be-broken",
	});
}

export default Component;
