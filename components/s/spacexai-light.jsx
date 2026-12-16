import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oggpqe9pg.css';

const viewBox = {"width":2176,"height":831,"left":40};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oggpqe9pg"/>`,
		"fallback": "thesvg-color:spacexai-light",
	});
}

export default Component;
