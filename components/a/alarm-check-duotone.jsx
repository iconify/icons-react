import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/elz6kj04d.css';
import '../../css/a/ati1otn1s.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="elz6kj04d"/><path class="ati1otn1s"/></g>`,
		"fallback": "pullo:alarm-check-duotone",
	});
}

export default Component;
