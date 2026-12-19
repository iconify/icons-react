import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/u1j1robpz.css';
import '../../css/h/hy7gy_b-v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="u1j1robpz"/><path class="hy7gy_b-v"/></g>`,
		"fallback": "fmicon:receipt-3-broken",
	});
}

export default Component;
