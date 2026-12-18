import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/o/oiwns_3xy.css';
import '../../css/k/kwwa0ybjw.css';
import '../../css/y/ylfq5e59h.css';
import '../../css/n/n1gw47fnj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="oiwns_3xy"/><path class="kwwa0ybjw"/><path class="ylfq5e59h"/><path class="n1gw47fnj"/></g>`,
		"fallback": "biskit:euro-circle",
	});
}

export default Component;
