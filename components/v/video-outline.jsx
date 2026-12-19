import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g-byyr1jn.css';
import '../../css/l/lee4hjbjm.css';
import '../../css/g/g7rhncfjp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g-byyr1jn"/><path class="lee4hjbjm"/><path class="g7rhncfjp"/></g>`,
		"fallback": "fmicon:video-outline",
	});
}

export default Component;
