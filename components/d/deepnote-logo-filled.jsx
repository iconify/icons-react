import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fjrw9ev7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fjrw9ev7u"/>`,
		"fallback": "kineticons:deepnote-logo-filled",
	});
}

export default Component;
