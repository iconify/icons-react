import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fvd9v8asp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fvd9v8asp"/>`,
		"fallback": "vadivam:beach-ball",
	});
}

export default Component;
