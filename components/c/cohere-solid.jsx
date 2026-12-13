import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fo0a9-b4c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fo0a9-b4c"/>`,
		"fallback": "iconaut:cohere-solid",
	});
}

export default Component;
