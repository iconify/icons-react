import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pj462h3ih.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pj462h3ih"/>`,
		"fallback": "kineticons:doctrine-logo-filled",
	});
}

export default Component;
