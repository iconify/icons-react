import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/h0ealhbnv.css';
import '../../css/k/krisz76mj.css';
import '../../css/d/drzjarbpz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="h0ealhbnv"/><path class="krisz76mj"/><path class="drzjarbpz"/></g>`,
		"fallback": "fmicon:javascript-broken",
	});
}

export default Component;
