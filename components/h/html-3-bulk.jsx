import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w7lw-0b3r.css';
import '../../css/l/l_k5akbzq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w7lw-0b3r"/><path class="l_k5akbzq"/></g>`,
		"fallback": "fmicon:html-3-bulk",
	});
}

export default Component;
