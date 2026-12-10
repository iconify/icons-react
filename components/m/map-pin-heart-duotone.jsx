import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rgb6qcr1e.css';
import '../../css/h/h0wk04k0c.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rgb6qcr1e"/><path class="h0wk04k0c"/></g>`,
		"fallback": "pullo:map-pin-heart-duotone",
	});
}

export default Component;
