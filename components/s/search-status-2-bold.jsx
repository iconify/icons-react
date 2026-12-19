import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tp5-jn8jf.css';
import '../../css/t/trhauocgp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tp5-jn8jf"/><path class="trhauocgp"/></g>`,
		"fallback": "fmicon:search-status-2-bold",
	});
}

export default Component;
