import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u-kug8b0p.css';
import '../../css/x/xi3xz78fz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u-kug8b0p wm-k"/><path class="wm-a xi3xz78fz"/></g>`,
		"fallback": "withicons:tornado-solid",
	});
}

export default Component;
