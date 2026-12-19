import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/p/pq-p6dngu.css';
import '../../css/t/t6_9s-iot.css';
import '../../css/d/d8f19abki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="pq-p6dngu"/><path class="t6_9s-iot"/><path class="d8f19abki"/></g>`,
		"fallback": "fmicon:tag-2-broken",
	});
}

export default Component;
