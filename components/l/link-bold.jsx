import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mknu0pb9x.css';
import '../../css/o/o1ne941xz.css';
import '../../css/v/vww9fmbhd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mknu0pb9x"/><path class="o1ne941xz"/><path class="vww9fmbhd"/></g>`,
		"fallback": "fmicon:link-bold",
	});
}

export default Component;
