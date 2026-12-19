import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xdv-cgbmi.css';
import '../../css/d/dgm4d22-d.css';
import '../../css/f/f2j0e0b6s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xdv-cgbmi"/><path class="dgm4d22-d"/><path class="f2j0e0b6s"/></g>`,
		"fallback": "fmicon:mobile-bulk",
	});
}

export default Component;
