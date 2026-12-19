import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i58vyeb_g.css';
import '../../css/c/cmeu_xb7n.css';
import '../../css/x/x29hdtbgs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i58vyeb_g"/><path class="cmeu_xb7n"/><path class="x29hdtbgs"/></g>`,
		"fallback": "fmicon:camera-slash-bold",
	});
}

export default Component;
