import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/wqp47ac2a.css';
import '../../css/q/qrbxjeode.css';
import '../../css/i/i3yfadcyh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="wqp47ac2a"/><path class="qrbxjeode"/><path class="i3yfadcyh"/></g>`,
		"fallback": "fmicon:polygon-matic-broken",
	});
}

export default Component;
