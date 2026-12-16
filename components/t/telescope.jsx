import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/h/hnofflbbj.css';
import '../../css/x/xk6ubb6cq.css';
import '../../css/y/yw309dt6f.css';
import '../../css/a/ak8qh47tn.css';
import '../../css/t/t696o2bru.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="hnofflbbj wm-shadow"/><path class="wm-shadow xk6ubb6cq"/><path class="yw309dt6f"/><path class="ak8qh47tn"/><path class="t696o2bru"/></g>`,
		"fallback": "withicons-brutal:telescope",
	});
}

export default Component;
