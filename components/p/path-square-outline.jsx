import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bszyaqbql.css';
import '../../css/g/g4a6b99qr.css';
import '../../css/i/ix1xnybrr.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bszyaqbql"/><path class="g4a6b99qr"/><path class="ix1xnybrr"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:path-square-outline",
	});
}

export default Component;
