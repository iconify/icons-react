import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aefz9n9ow.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aefz9n9ow"/>`,
		"fallback": "kineticons:letter-g",
	});
}

export default Component;
