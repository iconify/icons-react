import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/n/n6m9rlovs.css';
import '../../css/o/o7rwuqbdx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="n6m9rlovs wm-k"/><path class="o7rwuqbdx wm-s"/></g>`,
		"fallback": "withicons:spray-can-gloss",
	});
}

export default Component;
