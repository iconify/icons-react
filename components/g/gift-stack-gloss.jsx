import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/v/v17_q4_-l.css';
import '../../css/f/fh0_-7bzb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="v17_q4_-l wm-k"/><path class="fh0_-7bzb wm-a"/></g>`,
		"fallback": "withicons:gift-stack-gloss",
	});
}

export default Component;
