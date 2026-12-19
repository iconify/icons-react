import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/do550rbom.css';
import '../../css/i/iw28ve5ty.css';
import '../../css/c/cti53mcuw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="do550rbom"/><path class="iw28ve5ty"/><path class="cti53mcuw"/></g>`,
		"fallback": "fmicon:chart-outline",
	});
}

export default Component;
