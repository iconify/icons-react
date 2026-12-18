import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ccweujift.css';
import '../../css/a/ag9ew65-c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ccweujift"/><path class="ag9ew65-c"/></g>`,
		"fallback": "biskit:text-bold",
	});
}

export default Component;
