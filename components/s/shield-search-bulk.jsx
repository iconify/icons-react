import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kd0wsbbgu.css';
import '../../css/y/y9-l1q6vy.css';
import '../../css/t/t7ap2xf9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kd0wsbbgu"/><path class="y9-l1q6vy"/><path class="t7ap2xf9g"/></g>`,
		"fallback": "fmicon:shield-search-bulk",
	});
}

export default Component;
