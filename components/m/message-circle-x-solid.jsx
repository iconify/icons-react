import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/anoy5ij2q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="anoy5ij2q"/>`,
		"fallback": "withicons:message-circle-x-solid",
	});
}

export default Component;
