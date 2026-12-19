import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/pi6zvub-j.css';
import '../../css/p/pvep1hbek.css';
import '../../css/v/vvrus_ehl.css';
import '../../css/h/hh76fcbgr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="pi6zvub-j"/><path class="pvep1hbek"/><path class="vvrus_ehl"/><path class="hh76fcbgr"/></g>`,
		"fallback": "fmicon:presention-chart-twotone",
	});
}

export default Component;
