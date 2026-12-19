import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jehnbdjxt.css';
import '../../css/z/zbpld02eh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jehnbdjxt"/><path class="zbpld02eh"/></g>`,
		"fallback": "fmicon:profile-outline",
	});
}

export default Component;
