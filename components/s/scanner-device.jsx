import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/f/f0iv6m67t.css';
import '../../css/h/hhp-nkbrh.css';
import '../../css/x/xk5-zisvb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="f0iv6m67t"/><path class="hhp-nkbrh"/><path class="xk5-zisvb"/></g>`,
		"fallback": "biskit:scanner-device",
	});
}

export default Component;
