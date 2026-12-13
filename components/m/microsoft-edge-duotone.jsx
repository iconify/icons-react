import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/no-foybvu.css';
import '../../css/f/f7_vv5bkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="no-foybvu secondary"/><path class="f7_vv5bkq primary"/></g>`,
		"fallback": "iconaut:microsoft-edge-duotone",
	});
}

export default Component;
