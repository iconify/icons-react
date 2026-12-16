import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/u/uz38gdbrq.css';
import '../../css/f/fa9d77bri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="uz38gdbrq wm-k"/><path class="fa9d77bri wm-a"/></g>`,
		"fallback": "withicons:drone-gloss",
	});
}

export default Component;
