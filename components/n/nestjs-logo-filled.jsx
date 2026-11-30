import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ia-1onu6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ia-1onu6r"/>`,
		"fallback": "kineticons:nestjs-logo-filled",
	});
}

export default Component;
