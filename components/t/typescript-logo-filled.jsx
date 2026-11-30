import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e6n274bxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e6n274bxf"/>`,
		"fallback": "kineticons:typescript-logo-filled",
	});
}

export default Component;
