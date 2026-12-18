import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bsy22kbaq.css';
import '../../css/y/y17e-ttnf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bsy22kbaq"/><path class="y17e-ttnf"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:megaphone-off",
	});
}

export default Component;
