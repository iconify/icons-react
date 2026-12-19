import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lrqgevb4k.css';
import '../../css/n/n7hnbybag.css';
import '../../css/a/ab-dk5rqb.css';
import '../../css/i/i58vyeb_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lrqgevb4k"/><path class="n7hnbybag"/><path class="ab-dk5rqb"/><path class="i58vyeb_g"/></g>`,
		"fallback": "fmicon:microphone-slash-bold",
	});
}

export default Component;
