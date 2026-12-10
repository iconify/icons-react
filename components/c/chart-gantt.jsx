import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p-v83rbqs.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p-v83rbqs"/>`,
		"fallback": "pullo:chart-gantt",
	});
}

export default Component;
