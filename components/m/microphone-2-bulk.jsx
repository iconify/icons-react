import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s0cncwbfb.css';
import '../../css/y/y-lldw5bz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s0cncwbfb"/><path class="y-lldw5bz"/></g>`,
		"fallback": "fmicon:microphone-2-bulk",
	});
}

export default Component;
