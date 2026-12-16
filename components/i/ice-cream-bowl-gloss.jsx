import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/i/i992zyrht.css';
import '../../css/k/kiy1dqswa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="i992zyrht wm-k"/><path class="kiy1dqswa wm-a"/></g>`,
		"fallback": "withicons:ice-cream-bowl-gloss",
	});
}

export default Component;
