import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r7qwa7byh.css';
import '../../css/i/icnfe0bxr.css';
import '../../css/f/factwua4m.css';
import '../../css/y/y1kk-nb7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r7qwa7byh"/><path class="icnfe0bxr"/><path class="factwua4m"/><path class="y1kk-nb7i"/></g>`,
		"fallback": "fmicon:note-square-outline",
	});
}

export default Component;
