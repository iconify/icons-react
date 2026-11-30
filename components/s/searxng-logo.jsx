import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y-jt6ebmt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y-jt6ebmt"/>`,
		"fallback": "kineticons:searxng-logo",
	});
}

export default Component;
