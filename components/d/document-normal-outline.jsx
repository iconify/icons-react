import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z3xgsmbkk.css';
import '../../css/q/qo2sambds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z3xgsmbkk"/><path class="qo2sambds"/></g>`,
		"fallback": "fmicon:document-normal-outline",
	});
}

export default Component;
