import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/s/swn42ob8m.css';
import '../../css/i/ick8o1b-y.css';
import '../../css/w/wun_56ctm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="swn42ob8m"/><path class="ick8o1b-y"/><path class="wun_56ctm"/></g>`,
		"fallback": "biskit:lamp-off",
	});
}

export default Component;
