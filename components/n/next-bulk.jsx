import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gu6bimcfp.css';
import '../../css/g/gdhwahbmu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gu6bimcfp"/><path class="gdhwahbmu"/></g>`,
		"fallback": "fmicon:next-bulk",
	});
}

export default Component;
