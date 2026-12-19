import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/ro8-fbbgr.css';
import '../../css/x/xd-l8dbvq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ro8-fbbgr"/><path class="xd-l8dbvq"/></g>`,
		"fallback": "fmicon:bluetooth-rectangle-broken",
	});
}

export default Component;
