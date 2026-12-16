import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l5eak3k2p.css';
import '../../css/w/wg1un1bmy.css';
import '../../css/l/ld1xhccvo.css';
import '../../css/r/rnbvqsmgl.css';
import '../../css/d/d8d5asrbg.css';
import '../../css/r/rabqvwgpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="l5eak3k2p"><path class="wg1un1bmy wm-shadow"/><path class="ld1xhccvo wm-shadow"/><path class="rnbvqsmgl wm-shadow"/><path class="d8d5asrbg wm-k"/><path class="rabqvwgpe wm-s"/></g>`,
		"fallback": "withicons-brutal:tickets-plane",
	});
}

export default Component;
