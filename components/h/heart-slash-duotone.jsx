import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s7ec08buy.css';
import '../../css/d/d_cj8eb9c.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s7ec08buy"/><path class="d_cj8eb9c"/></g>`,
		"fallback": "pullo:heart-slash-duotone",
	});
}

export default Component;
