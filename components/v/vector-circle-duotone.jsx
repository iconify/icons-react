import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jbr9mtbxl.css';
import '../../css/f/fe69sbbjr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jbr9mtbxl secondary"/><path class="fe69sbbjr primary"/></g>`,
		"fallback": "iconaut:vector-circle-duotone",
	});
}

export default Component;
