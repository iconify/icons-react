import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/og7b3lb1j.css';
import '../../css/r/rtehg9b0m.css';
import '../../css/m/m2--cwbwo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="og7b3lb1j"/><path class="rtehg9b0m"/><path class="m2--cwbwo"/></g>`,
		"fallback": "fmicon:scanner-twotone",
	});
}

export default Component;
