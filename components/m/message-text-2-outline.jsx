import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wx_pnib3k.css';
import '../../css/m/m7d-8nour.css';
import '../../css/l/l4h-t5brt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wx_pnib3k"/><path class="m7d-8nour"/><path class="l4h-t5brt"/></g>`,
		"fallback": "fmicon:message-text-2-outline",
	});
}

export default Component;
