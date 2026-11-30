import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/luy3mwbwa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="luy3mwbwa"/>`,
		"fallback": "kineticons:code-climate-logo-filled",
	});
}

export default Component;
