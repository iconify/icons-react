import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mh-86lbba.css';
import '../../css/x/x1uv6yb8z.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mh-86lbba"/><path class="x1uv6yb8z"/></g>`,
		"fallback": "pullo:x-octagon-duotone",
	});
}

export default Component;
