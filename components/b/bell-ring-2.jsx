import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/l/lzstw_b-r.css';
import '../../css/p/pg73xexdm.css';
import '../../css/c/cu1-3kb0k.css';
import '../../css/w/wx4ez4j3t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="lzstw_b-r"/><path class="pg73xexdm"/><path class="cu1-3kb0k"/><path class="wx4ez4j3t"/></g>`,
		"fallback": "biskit:bell-ring-2",
	});
}

export default Component;
