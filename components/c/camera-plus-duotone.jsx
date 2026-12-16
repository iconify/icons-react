import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t2axsnb6q.css';
import '../../css/m/m86fb2kvk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary t2axsnb6q"/><path class="m86fb2kvk primary"/></g>`,
		"fallback": "iconaut:camera-plus-duotone",
	});
}

export default Component;
