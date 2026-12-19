import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/icxgtiblu.css';
import '../../css/b/ba7qpfbmj.css';
import '../../css/s/s_q0r8dni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="icxgtiblu"/><path class="ba7qpfbmj"/><path class="s_q0r8dni"/></g>`,
		"fallback": "fmicon:heart-search-outline",
	});
}

export default Component;
