import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z_6n1gbbr.css';
import '../../css/y/yrb0e4b-m.css';
import '../../css/x/x4edmvb7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z_6n1gbbr"/><path class="yrb0e4b-m"/><path class="x4edmvb7u"/></g>`,
		"fallback": "fmicon:received-bulk",
	});
}

export default Component;
