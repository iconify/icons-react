import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/w/wbv21eb3q.css';
import '../../css/i/i9m0-9b-g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="wbv21eb3q wm-k"/><path class="i9m0-9b-g wm-s"/></g>`,
		"fallback": "withicons:server-crash-gloss",
	});
}

export default Component;
