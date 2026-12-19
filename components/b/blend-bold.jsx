import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w2c83fdtf.css';
import '../../css/j/jfe-3hb2b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w2c83fdtf"/><path class="jfe-3hb2b"/></g>`,
		"fallback": "fmicon:blend-bold",
	});
}

export default Component;
