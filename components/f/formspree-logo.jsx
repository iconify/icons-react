import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hvjjw4dpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hvjjw4dpd"/>`,
		"fallback": "kineticons:formspree-logo",
	});
}

export default Component;
