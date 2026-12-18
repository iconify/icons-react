import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/o/oiwns_3xy.css';
import '../../css/z/zc4-cac8c.css';
import '../../css/j/jdr7sz4-q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="oiwns_3xy"/><path class="zc4-cac8c"/><path class="jdr7sz4-q"/></g>`,
		"fallback": "biskit:dollar-circle",
	});
}

export default Component;
