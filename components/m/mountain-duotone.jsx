import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/khnn2mo2n.css';
import '../../css/t/tu-j005bd.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="khnn2mo2n"/><path class="tu-j005bd"/></g>`,
		"fallback": "pullo:mountain-duotone",
	});
}

export default Component;
