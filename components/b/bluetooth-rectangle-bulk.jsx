import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mkg4dhq8n.css';
import '../../css/y/yu6e47bgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mkg4dhq8n"/><path class="yu6e47bgq"/></g>`,
		"fallback": "fmicon:bluetooth-rectangle-bulk",
	});
}

export default Component;
