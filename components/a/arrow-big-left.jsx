import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/onr4l8b4u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="onr4l8b4u"/>`,
		"fallback": "withicons-bauhaus:arrow-big-left",
	});
}

export default Component;
