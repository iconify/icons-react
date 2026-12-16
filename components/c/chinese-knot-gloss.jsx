import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/z/z-yz6hbbb.css';
import '../../css/u/uys9u_beh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="wm-k z-yz6hbbb"/><path class="uys9u_beh wm-a"/></g>`,
		"fallback": "withicons:chinese-knot-gloss",
	});
}

export default Component;
