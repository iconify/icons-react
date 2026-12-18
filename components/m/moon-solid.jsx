import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e1sid5b1u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e1sid5b1u"/>`,
		"fallback": "pikaicons:moon-solid",
	});
}

export default Component;
