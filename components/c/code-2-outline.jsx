import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ao1dsyb7o.css';
import '../../css/w/wp4d3-b0y.css';
import '../../css/e/ew6244cld.css';
import '../../css/o/oysvb4bdl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ao1dsyb7o"/><path class="wp4d3-b0y"/><path class="ew6244cld"/><path class="oysvb4bdl"/></g>`,
		"fallback": "fmicon:code-2-outline",
	});
}

export default Component;
