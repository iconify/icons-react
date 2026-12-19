import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/i/iqz7r29hr.css';
import '../../css/f/fot29ju9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="iqz7r29hr"/><path class="fot29ju9g"/></g>`,
		"fallback": "fmicon:back-square-outline",
	});
}

export default Component;
