import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tjbfrbt7f.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tjbfrbt7f"/>`,
		"fallback": "pullo:router-thin",
	});
}

export default Component;
