import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c6tqktl6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c6tqktl6t"/>`,
		"fallback": "kineticons:development-containers-logo",
	});
}

export default Component;
