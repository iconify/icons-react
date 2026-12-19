import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w3lf38y-e.css';
import '../../css/y/y-lldw5bz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w3lf38y-e"/><path class="y-lldw5bz"/></g>`,
		"fallback": "fmicon:microphone-2-bold",
	});
}

export default Component;
