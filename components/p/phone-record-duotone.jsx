import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n88yo0b0y.css';
import '../../css/h/h8fr_gb4b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n88yo0b0y secondary"/><path class="h8fr_gb4b primary"/></g>`,
		"fallback": "iconaut:phone-record-duotone",
	});
}

export default Component;
