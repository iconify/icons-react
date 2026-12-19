import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bf4xom6rn.css';
import '../../css/w/w92cwjbgu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bf4xom6rn"/><path class="w92cwjbgu"/></g>`,
		"fallback": "fmicon:cloud-sunny-bulk",
	});
}

export default Component;
