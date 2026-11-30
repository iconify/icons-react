import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nhsq8b_ih.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nhsq8b_ih"/>`,
		"fallback": "kineticons:tensorflow-logo",
	});
}

export default Component;
