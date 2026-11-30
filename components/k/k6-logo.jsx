import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yli8q7b9e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yli8q7b9e"/>`,
		"fallback": "kineticons:k6-logo",
	});
}

export default Component;
