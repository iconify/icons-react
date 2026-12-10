import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rz697pbve.css';
import '../../css/h/hd9ealbqm.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rz697pbve"/><path class="hd9ealbqm"/></g>`,
		"fallback": "pullo:map-pin-check-duotone",
	});
}

export default Component;
