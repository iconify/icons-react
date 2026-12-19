import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e7i2wgfga.css';
import '../../css/g/g0vhqbc9v.css';
import '../../css/f/fw3nxqbgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e7i2wgfga"/><path class="g0vhqbc9v"/><path class="fw3nxqbgq"/></g>`,
		"fallback": "fmicon:refresh-bulk",
	});
}

export default Component;
