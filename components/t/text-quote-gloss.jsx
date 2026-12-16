import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/z/zls317b6p.css';
import '../../css/p/pkyhx5b1l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="wm-k zls317b6p"/><path class="pkyhx5b1l wm-a"/></g>`,
		"fallback": "withicons:text-quote-gloss",
	});
}

export default Component;
