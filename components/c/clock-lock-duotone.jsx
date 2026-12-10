import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hsnyvn01n.css';
import '../../css/a/ail5htbir.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hsnyvn01n"/><path class="ail5htbir"/></g>`,
		"fallback": "pullo:clock-lock-duotone",
	});
}

export default Component;
