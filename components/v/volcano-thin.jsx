import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l1vugt3wi.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l1vugt3wi"/>`,
		"fallback": "pullo:volcano-thin",
	});
}

export default Component;
