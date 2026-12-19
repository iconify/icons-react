import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ep96h0b4e.css';
import '../../css/d/d3psbrbpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ep96h0b4e"/><path class="d3psbrbpo"/></g>`,
		"fallback": "fmicon:sun-bulk",
	});
}

export default Component;
