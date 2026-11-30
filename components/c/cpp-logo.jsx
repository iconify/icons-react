import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/db-rr8mzc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="db-rr8mzc"/>`,
		"fallback": "kineticons:cpp-logo",
	});
}

export default Component;
