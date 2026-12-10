import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x7jv81ysx.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x7jv81ysx"/>`,
		"fallback": "pullo:hourglass-slash-fill",
	});
}

export default Component;
