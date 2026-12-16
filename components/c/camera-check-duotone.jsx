import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vqch48btm.css';
import '../../css/z/ztpnsmbnp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary vqch48btm"/><path class="primary ztpnsmbnp"/></g>`,
		"fallback": "iconaut:camera-check-duotone",
	});
}

export default Component;
