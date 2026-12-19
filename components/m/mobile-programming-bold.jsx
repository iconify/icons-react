import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rs_2lm3cv.css';
import '../../css/c/cgo3-4lly.css';
import '../../css/i/ir5gm-nvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rs_2lm3cv"/><path class="cgo3-4lly"/><path class="ir5gm-nvd"/></g>`,
		"fallback": "fmicon:mobile-programming-bold",
	});
}

export default Component;
