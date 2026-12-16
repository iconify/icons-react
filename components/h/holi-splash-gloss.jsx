import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/y/y24xc-bbo.css';
import '../../css/i/i7a6rkc2e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="wm-a y24xc-bbo"/><path class="i7a6rkc2e wm-s"/></g>`,
		"fallback": "withicons:holi-splash-gloss",
	});
}

export default Component;
