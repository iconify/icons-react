import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hhn3iac5v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hhn3iac5v"/>`,
		"fallback": "kineticons:fastapi-logo-filled",
	});
}

export default Component;
