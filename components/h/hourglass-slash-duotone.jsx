import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d-s4n_qqc.css';
import '../../css/i/ip2dok6uz.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d-s4n_qqc"/><path class="ip2dok6uz"/></g>`,
		"fallback": "pullo:hourglass-slash-duotone",
	});
}

export default Component;
