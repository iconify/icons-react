import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cnnnkpbag.css';
import '../../css/r/r_qbu8bnr.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cnnnkpbag"/><path class="r_qbu8bnr"/></g>`,
		"fallback": "pullo:sundial-duotone",
	});
}

export default Component;
