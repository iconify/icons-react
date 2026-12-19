import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fxz3j3x0i.css';
import '../../css/x/x1oloprlz.css';
import '../../css/w/wehfy6qfo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fxz3j3x0i"/><path class="x1oloprlz"/><path class="wehfy6qfo"/></g>`,
		"fallback": "fmicon:cloud-notif-outline",
	});
}

export default Component;
