import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tc8qes9ka.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tc8qes9ka"/>`,
		"fallback": "pullo:trumpet-thin",
	});
}

export default Component;
