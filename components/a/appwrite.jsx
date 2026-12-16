import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x3r3exl6j.css';
import '../../css/x/x36svw8lp.css';
import '../../css/z/zht3w1lmd.css';

const viewBox = {"width":24.5,"height":22};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="x3r3exl6j"><path class="x36svw8lp"/><path class="zht3w1lmd"/></g>`,
		"fallback": "thesvg-color:appwrite",
	});
}

export default Component;
