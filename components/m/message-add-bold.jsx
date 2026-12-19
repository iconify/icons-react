import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g346e0b2k.css';
import '../../css/m/mohgjl93n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g346e0b2k"/><path class="mohgjl93n"/></g>`,
		"fallback": "fmicon:message-add-bold",
	});
}

export default Component;
