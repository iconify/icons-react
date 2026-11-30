import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h73aypbyl.css';
import '../../css/w/wwst-bbsl.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h73aypbyl"/><path class="wwst-bbsl"/></g>`,
		"fallback": "kubai-duotone:toggle",
	});
}

export default Component;
