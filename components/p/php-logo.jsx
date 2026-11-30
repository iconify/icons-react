import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c-uu8-brr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c-uu8-brr"/>`,
		"fallback": "kineticons:php-logo",
	});
}

export default Component;
