import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p-qx6tbbb.css';
import '../../css/f/fhdzjib-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p-qx6tbbb"/><path class="fhdzjib-j"/></g>`,
		"fallback": "fmicon:timer-bold",
	});
}

export default Component;
