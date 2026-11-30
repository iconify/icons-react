import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dahgawr4d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dahgawr4d"/>`,
		"fallback": "kineticons:andela-logo-filled",
	});
}

export default Component;
