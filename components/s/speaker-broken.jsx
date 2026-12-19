import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/v/v54b7ibsq.css';
import '../../css/q/q6synmocd.css';
import '../../css/x/xzb0r6bhc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="v54b7ibsq"/><path class="q6synmocd"/><path class="xzb0r6bhc"/></g>`,
		"fallback": "fmicon:speaker-broken",
	});
}

export default Component;
