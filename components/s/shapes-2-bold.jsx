import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/abrumfj2g.css';
import '../../css/b/buxcafb6x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="abrumfj2g"/><path class="buxcafb6x"/></g>`,
		"fallback": "fmicon:shapes-2-bold",
	});
}

export default Component;
