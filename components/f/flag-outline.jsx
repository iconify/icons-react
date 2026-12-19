import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a4pmf4msr.css';
import '../../css/d/dwhmxd31b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a4pmf4msr"/><path class="dwhmxd31b"/></g>`,
		"fallback": "fmicon:flag-outline",
	});
}

export default Component;
