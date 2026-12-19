import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/erz6j-nfi.css';
import '../../css/a/adg4b3b9c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="erz6j-nfi"/><path class="adg4b3b9c"/></g>`,
		"fallback": "fmicon:user-minus-bold",
	});
}

export default Component;
