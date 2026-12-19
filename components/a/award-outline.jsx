import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aycivy1ne.css';
import '../../css/x/x2zg4xbfp.css';
import '../../css/f/fab7i96in.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="aycivy1ne"/><path class="x2zg4xbfp"/><path class="fab7i96in"/></g>`,
		"fallback": "fmicon:award-outline",
	});
}

export default Component;
