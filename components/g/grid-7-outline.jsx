import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/m/mcwg0kv9p.css';
import '../../css/n/nh8q5pdak.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="mcwg0kv9p"/><path class="nh8q5pdak"/></g>`,
		"fallback": "fmicon:grid-7-outline",
	});
}

export default Component;
