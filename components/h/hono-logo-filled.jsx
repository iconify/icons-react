import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/ws3tp147v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ws3tp147v"/>`,
		"fallback": "kineticons:hono-logo-filled",
	});
}

export default Component;
