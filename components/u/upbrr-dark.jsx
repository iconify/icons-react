import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fo75vrbei.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fo75vrbei"/>`,
		"fallback": "selfhst:upbrr-dark",
	});
}

export default Component;
