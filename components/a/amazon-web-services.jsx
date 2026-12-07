import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p4o7-9mxl.css';
import '../../css/o/o--g20pkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p4o7-9mxl"/><path class="o--g20pkz"/></g>`,
		"fallback": "reicon:amazon-web-services",
	});
}

export default Component;
