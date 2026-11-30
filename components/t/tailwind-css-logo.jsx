import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w-qyqv08f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w-qyqv08f"/>`,
		"fallback": "kineticons:tailwind-css-logo",
	});
}

export default Component;
