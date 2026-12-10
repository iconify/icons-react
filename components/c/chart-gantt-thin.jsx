import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bb9bz9b6t.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bb9bz9b6t"/>`,
		"fallback": "pullo:chart-gantt-thin",
	});
}

export default Component;
