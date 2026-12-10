import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o61k6sbbq.css';
import '../../css/m/mgwodxbif.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="o61k6sbbq"/><path class="mgwodxbif"/></g>`,
		"fallback": "pullo:clock-x-duotone",
	});
}

export default Component;
