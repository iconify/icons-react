import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fpo4hwt0u.css';
import '../../css/k/klkm_6pny.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fpo4hwt0u secondary"/><path class="klkm_6pny primary"/></g>`,
		"fallback": "iconaut:circuit-led-duotone",
	});
}

export default Component;
