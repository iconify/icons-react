import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mrn48-tqd.css';
import '../../css/y/ypt0nhb4w.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mrn48-tqd"/><path class="ypt0nhb4w"/></g>`,
		"fallback": "pullo:user-clock-duotone",
	});
}

export default Component;
