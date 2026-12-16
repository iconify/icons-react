import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/l/l577wnbzf.css';
import '../../css/m/m6fogwijw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="l577wnbzf wm-k"/><path class="m6fogwijw wm-a"/></g>`,
		"fallback": "withicons:avatar-monster-fluffy-gloss",
	});
}

export default Component;
