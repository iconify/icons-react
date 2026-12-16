import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q9aygbc0b.css';
import '../../css/e/emb17nb5o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="q9aygbc0b secondary"/><path class="emb17nb5o primary"/></g>`,
		"fallback": "iconaut:print-portrait-short-duotone",
	});
}

export default Component;
