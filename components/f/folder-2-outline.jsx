import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fhe9--9mj.css';
import '../../css/p/p619kegea.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fhe9--9mj"/><path class="p619kegea"/></g>`,
		"fallback": "fmicon:folder-2-outline",
	});
}

export default Component;
