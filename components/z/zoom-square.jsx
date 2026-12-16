import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/ddvgu8bvv.css';
import '../../css/z/z-v_75aru.css';
import '../../css/b/bh_0vjbds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ddvgu8bvv"><path class="z-v_75aru"/><path class="bh_0vjbds"/></g>`,
		"fallback": "hugeicons:zoom-square",
	});
}

export default Component;
