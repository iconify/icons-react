import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h-12-o7-l.css';
import '../../css/v/v2djzb-9g.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h-12-o7-l"/><path class="v2djzb-9g"/></g>`,
		"fallback": "pullo:globe-europe-duotone",
	});
}

export default Component;
