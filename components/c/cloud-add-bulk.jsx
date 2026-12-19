import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i3q9alnsq.css';
import '../../css/w/wbr2qelaa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i3q9alnsq"/><path class="wbr2qelaa"/></g>`,
		"fallback": "fmicon:cloud-add-bulk",
	});
}

export default Component;
