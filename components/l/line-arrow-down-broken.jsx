import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/f/fz24rgb_m.css';
import '../../css/s/s6lt3tbyo.css';
import '../../css/t/t3k5yxbka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="fz24rgb_m"/><path class="s6lt3tbyo"/><path class="t3k5yxbka"/></g>`,
		"fallback": "fmicon:line-arrow-down-broken",
	});
}

export default Component;
