import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nwbf57k1a.css';
import '../../css/e/erz6j-nfi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nwbf57k1a"/><path class="erz6j-nfi"/></g>`,
		"fallback": "fmicon:user-edit-bold",
	});
}

export default Component;
