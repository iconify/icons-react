import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vcmx68wmu.css';
import '../../css/h/h7ekceg3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vcmx68wmu"/><path class="h7ekceg3v"/></g>`,
		"fallback": "fmicon:tag-outline",
	});
}

export default Component;
