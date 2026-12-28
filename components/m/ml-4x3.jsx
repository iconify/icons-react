import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/xemf46wln.css';
import '../../css/i/ijjwzr3nz.css';
import '../../css/b/b1-ybdbrq.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="xemf46wln"/><path class="ijjwzr3nz"/><path class="b1-ybdbrq"/></g>`,
		"fallback": "flag:ml-4x3",
	});
}

export default Component;
